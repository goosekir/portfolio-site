import { readFile, writeFile } from "node:fs/promises";

const manualText = await readFile(
  "./src/data/film-directors.json",
  "utf8"
);

const foundText = await readFile(
  "./imports/found-directors.json",
  "utf8"
);

const manualDirectors = JSON.parse(manualText);
const foundDirectors = JSON.parse(foundText);
const mergedDirectors = {
  ...foundDirectors,
  ...manualDirectors,
};

const jsonText = JSON.stringify(mergedDirectors, null, 2);
await writeFile(`./src/data/film-directors.json`, jsonText, "utf8")
console.log(Object.keys(mergedDirectors).length);