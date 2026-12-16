import { readFile, writeFile } from "node:fs/promises";

const token = process.env.TMDB_READ_TOKEN;

if(!token) {
  throw new Error("TMDB token not found");
}

async function fetchArtworkOptions(tmdbId, mediaType = "movie") {
  const url = new URL(
    `https://api.themoviedb.org/3/${mediaType}/${tmdbId}/images`
  );

  const response = await fetchWithRetry(url, {
    headers: {
      Authorization: `Bearer ${token}`,
      accept: "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(`TMDB image lookup failed: ${response.status}`);
  }

  const data = await response.json();

  return {
    posters: data.posters,
    backdrops: data.backdrops,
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

const options = await fetchArtworkOptions(11220);

console.log(`available posters: ${options.posters.length}`);
console.log(`available backdrops: ${options.backdrops.length}`);

const frenchPosters = (options.posters).filter(
  (poster) => poster.iso_639_1 === "fr"
);

console.log(frenchPosters);
console.log(`French posters: ${frenchPosters.length}`);

await writeFile(
  "./public/data/artwork-options/11220.json",
  JSON.stringify(options, null, 2),
  "utf8"
);