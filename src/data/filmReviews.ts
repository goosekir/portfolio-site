export type FilmReview = {
  title: string;
  director: string;
  year: number;
  rating: number;
  date: string;
  url: string;
  text: string;
};

export type FilmHistory = {
  title: string;
  director: string;
  year: number;
  reviews: FilmReview[];
};

export function groupReviews(reviews: FilmReview[]): FilmHistory[] {
  const groups: Record<string, FilmHistory> = {};
  for (const review of reviews) {
    const filmKey = `${review.title} (${review.year})`;

    if (!groups[filmKey]) {
      groups[filmKey] = {
        title: review.title,
        director: review.director,
        year: review.year,
        reviews: [],
      };
    }

    groups[filmKey].reviews.push(review);
  }

  const films = Object.values(groups);

  for (const film of films) {
    film.reviews.sort((a, b) => b.date.localeCompare(a.date));
  }

  return films;
}