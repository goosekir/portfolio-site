import { readFile, writeFile } from "node:fs/promises";

const token = process.env.TMDB_READ_TOKEN;

if(!token) {
  throw new Error("TMDB token not found");
}

const selectedArtwork = await readFile(
  "./src/data/selected-artwork-ids.json",
  "utf8"
);

const filmArtwork = await readFile(
  "./src/data/film-artwork.json",
  "utf8"
);

const sArtwork = JSON.parse(selectedArtwork);
const fArtwork = JSON.parse(filmArtwork);

async function fetchArtworkByID(tmdbId, mediaType = "movie") {
  const url = new URL(`https://api.themoviedb.org/3/${mediaType}/${tmdbId}`);

  const response = await fetchWithRetry(url, {
    headers: {
      Authorization: `Bearer ${token}`,
      accept: "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(`TMDB fetch failed: ${response.status}`)
  }

  const data = await response.json();

  return {
    tmdbId: data.id,
    mediaType,
    posterPath: data.poster_path,
    backdropPath: data.backdrop_path,
  };
}

function getMediaType(filmKey) {
  if (
    filmKey === "FLCL (2000)" ||
    filmKey === "Neon Genesis Evangelion (1995)" ||
    filmKey === "Twin Peaks: The Return (2017)"
  ) {
    return "tv";
  }

  return "movie";
}

const updatedArtwork = { ...fArtwork };
const failedArtwork = [];

for (const [filmKey, tmdbId] of Object.entries(sArtwork)) {
  try {
    const mediaType = getMediaType(filmKey);
    const artwork = await fetchArtworkByID(tmdbId, mediaType);

    updatedArtwork[filmKey] = artwork;

    console.log(`Updated ${filmKey}:`, artwork);
  } catch (error) {
      failedArtwork.push({
        film: filmKey,
        tmdbId,
        reason: error.message,
      });

      console.log(`Failed: ${filmKey} - ${error.message}`);
  }

  await delay(300);
} 

await writeFile(
  "./src/data/film-artwork.json",
  JSON.stringify(updatedArtwork, null, 2),
  "utf8"
);

await writeFile(
  "./imports/failed-selected-artwork.json",
  JSON.stringify(failedArtwork, null, 2),
  "utf8"
);

console.log(`Updated artworks: ${Object.keys(sArtwork).length - failedArtwork.length}`);
console.log(`Failed artworks: ${failedArtwork.length}`);
console.log(`Total films with artwork metadata: ${Object.keys(updatedArtwork).length}`);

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

  const missingPosters = Object.entries(updatedArtwork).filter(
    ([, artwork]) => !artwork.posterPath
  );

  const missingBackdrops = Object.entries(updatedArtwork).filter(
    ([, artwork]) => !artwork.backdropPath
  );

  const missingMediaTypes = Object.values(updatedArtwork).filter(
    (artwork) => !artwork.mediaType
  );

  console.log("missing posters:", missingPosters.map(([filmKey]) => filmKey));
  console.log("missing backdrops:", missingBackdrops.map(([filmKey]) => filmKey));
  console.log("missing media types:", missingMediaTypes.length);