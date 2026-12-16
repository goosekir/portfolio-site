import { readFile, writeFile} from "node:fs/promises";

const artworkTxt = await readFile(
  "./src/data/film-artwork.json",
  "utf8"
);

const artworkData = JSON.parse(artworkTxt);

let normalizedCount = 0;

for (const artwork of Object.values(artworkData)) {
  if (!artwork.mediaType) {
    artwork.mediaType = "movie";
    normalizedCount++;
  }
}

await writeFile(
  "./src/data/film-artwork.json",
  JSON.stringify(artworkData, null, 2),
  "utf8"
);

console.log(`Normalized entries: ${normalizedCount}`);