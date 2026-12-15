import { readFile, writeFile } from "node:fs/promises";

const token = process.env.TMDB_READ_TOKEN;

if(!token) {
  throw new Error("TMDB token not found");
}

async function fetchFilmArtwork(title, year) {
  const url = new URL("https://api.themoviedb.org/3/search/movie");

  url.searchParams.set("query", title);
  url.searchParams.set("year", String(year));

  const response = await fetchWithRetry(url, {
    headers: {
      Authorization: `Bearer ${token}`,
      accept: "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(`${response.status}`)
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

  return {
    tmdbId: matchedMovie.id,
    posterPath: matchedMovie.poster_path,
    backdropPath: matchedMovie.backdrop_path,
  };
}

const directorText = await readFile(
  "./src/data/film-directors.json",
  "utf8"
);

const directors = JSON.parse(directorText);

const filmsToLookup = Object.keys(directors).map(
  (entry) => parseFilmEntry(entry)
);

const foundArtwork = {};
const failedFilms = [];

for (const film of filmsToLookup) {
  try {
    const artwork = await fetchFilmArtwork(film.title, film.year);

    const filmKey = `${film.title} (${film.year})`;

    foundArtwork[filmKey] = artwork;

    console.log(`${filmKey}:`, artwork);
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

const jsonText = JSON.stringify(foundArtwork, null, 2);
await writeFile(`./src/data/film-artwork.json`, jsonText, "utf8");

const failedJsonText = JSON.stringify(failedFilms, null, 2);
await writeFile(`./imports/failed-artwork.json`, failedJsonText, "utf8");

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

console.log(`Successful lookups: ${Object.keys(foundArtwork).length}`);
console.log(`Failed lookups: ${failedFilms.length}`);