import { readFile, writeFile } from "node:fs/promises";

const token = process.env.TMDB_READ_TOKEN;

if(!token) {
  throw new Error("TMDB token not found");
}

function getDirectorNames(credits) {
  const directors = credits.crew.filter(
    (person) => person.job === "Director"
  );
  return directors.map((person) => person.name).join(", ");
}

async function fetchFilmDirector(title, year) {
  const url = new URL("https://api.themoviedb.org/3/search/movie");
  url.searchParams.set("query", title);
  url.searchParams.set("year", String(year));

  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${token}`,
      accept: "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(`TMDB search failed: ${response.status}`);
  }

  const data = await response.json();

  if (data.total_pages > 1) {
    throw new Error(`Multiple search pages: ${title} (${year})`);
  }

  const matches = data.results.filter(
    (movie) =>
      movie.title === title &&
      movie.release_date?.startsWith(String(year))
  );

  if (matches.length === 0) {
    throw new Error(`No matching movie: ${title} (${year})`);
  }
  if (matches.length > 1) {
    throw new Error(`Ambiguous match: ${title} (${year})`);
  }

  const matchedMovie = matches[0];

  const creditsResponse = await fetch(
    `https://api.themoviedb.org/3/movie/${matchedMovie.id}/credits`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        accept: "application/json",
      },
    }
  );

  if (!creditsResponse.ok) {
    throw new Error(`TMDB credits failed: ${creditsResponse.status}`);
  }

  const credits = await creditsResponse.json();

  const director = getDirectorNames(credits)

  if (!director) {
    throw new Error(`No director credits: ${title} (${year})`);
  }

  return director;
}

const missingText = await readFile(
  "./imports/missing-directors.txt",
  "utf8"
);

const missingFilms = missingText.trim().split(/\r?\n/);

function parseFilmEntry(entry) {
  const match = entry.match(/^(.*) \((\d{4})\)$/);
  
  if (!match) {
    throw new Error(`Invalid film format: ${entry}`);
  }
  return { 
    title: match[1],
    year: Number(match[2]),
  };
}

const filmsToLookup = missingFilms.map((entry) => parseFilmEntry(entry));

const foundDirectors = {};

const failedFilms = [];

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchWithRetry(url, options) {
  let response = await fetch(url, options);

  if (response.status === 429) {
    console.log("Rate limited. Retrying in 10 seconds...");
    await delay(10000);
    response = await fetch(url, options);
  }

  return response;
}

for (const film of filmsToLookup) {
  try{
    const director = await fetchFilmDirector(film.title, film.year);
    const filmKey = `${film.title} (${film.year})`;
    foundDirectors[filmKey] = director;

    console.log(`${film.title} (${film.year}): ${director}`);
  } catch (error) {
    failedFilms.push({
      title: film.title,
      year: film.year,
      reason: error.message,
    });
    console.log(`Failed: ${film.title} (${film.year}) - ${error.message}`);
  }
  await delay(300);
}

const jsonText = JSON.stringify(foundDirectors, null, 2);
await writeFile(`./imports/found-directors.json`, jsonText, "utf8")

const failedJsonText = JSON.stringify(failedFilms, null, 2);
await writeFile(`./imports/failed-directors.json`, failedJsonText, "utf8")


console.log(`Successful lookups: ${Object.keys(foundDirectors).length}`);
console.log(`Failed lookups: ${failedFilms.length}`);