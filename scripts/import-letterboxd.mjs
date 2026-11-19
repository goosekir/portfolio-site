import { readFile } from "node:fs/promises";

const csvText = await readFile("./imports/reviews.csv", "utf8");

console.log(csvText.slice(0, 250));