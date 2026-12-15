import { readFile, writeFile } from "node:fs/promises";

const token = process.env.TMDB_READ_TOKEN;

if(!token) {
  throw new Error("TMDB token not found");
}

const failedText = await readFile(
  "./imports/failed-artwork.json",
  "utf8"
);

const failedFilms = JSON.parse(failedText);

const artworkText = await readFile(
  "./src/data/film-artwork.json",
  "utf8"
);

const foundArtwork = JSON.parse(artworkText);

async function searchFilmCandidates(title, year) {
  const url = new URL(
    "https://api.themoviedb.org/3/search/movie"
  );

  url.searchParams.set("query", title);

  if (year !== undefined) {
    url.searchParams.set("year", String(year));
  }

  const response = await fetchWithRetry(url, {
    headers: {
      Authorization: `Bearer ${token}`,
      accept: "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(`TMDB search failed: ${response.status}`);
  }

  const data = await response.json();

  return data.results.map((movie) => ({
    tmdbId: movie.id,
    title: movie.title,
    releaseDate: movie.release_date,
    posterPath: movie.poster_path,
    backdropPath: movie.backdrop_path,
  }));
}

const filmCandidates = {};

for (const film of failedFilms) {
  try {
    const candidates = await searchFilmCandidates(film.title);

    const filmKey = `${film.title} (${film.year})`;

    filmCandidates[filmKey] = candidates;

    console.log(`${filmKey}: ${candidates.length} candidates found`)
  } catch (error) {
    console.log(`Failed: ${film.title} - ${error.message}`);
  }

  await delay(300);
}

await writeFile(
  "./imports/artwork-candidates.json",
  JSON.stringify(filmCandidates, null, 2),
  "utf8"
);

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