import { parse } from "csv-parse/sync"
import { readFile, writeFile } from "node:fs/promises";

const csvText = await readFile("./imports/reviews.csv", "utf8");
const directorText = await readFile("./src/data/film-directors.json", "utf8");
const directors = JSON.parse(directorText);
const reviews = parse(csvText, {
  columns: true,
  skip_empty_lines: true,
  bom: true,
});
const filmReviews = reviews.map((review) => ({
  title: review.Name,
  director: directors[`${review.Name} (${review.Year})`] ?? null,
  year: Number(review.Year),
  rating: Number(review.Rating),
  date: review.Date,
  url: review["Letterboxd URI"],
  text: review.Review,
}));
const missingFilms = filmReviews.filter(
  (review) => review.director === null
);
const missingFilmTitles = missingFilms.map(
  (review) => `${review.title} (${review.year})`
);
const uniqueMissingFilms = new Set(missingFilmTitles);
const missingFilmList = [...uniqueMissingFilms].sort();
const jsonText = JSON.stringify(filmReviews, null, 2);
await writeFile("./public/data/letterboxd-reviews.json", jsonText, "utf8");
await writeFile(
  "./imports/missing-directors.txt",
  missingFilmList.join("\n"),
  "utf8"
);

console.log("");
console.log(directors["Look Back (2024)"]);
console.log((filmReviews.filter((review) => review.director === null)).length);
console.log(uniqueMissingFilms.size);