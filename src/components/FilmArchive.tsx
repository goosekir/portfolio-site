import { useState, useEffect } from "react";
import ReviewWindow from "./ReviewWindow";

type FilmReview = {
  title: string;
  director: string;
  year: number;
  rating: number;
  date: string;
  url: string;
  text: string;
};

type FilmHistory = {
  title: string;
  director: string;
  year: number;
  reviews: FilmReview[];
};

function FilmArchive() {
  const [reviews, setReviews] = useState<FilmReview[]>([]);
  const [selectedReview, setSelectedReview] = useState<FilmReview | null>(null);

  // 1. Fetch the data
  useEffect(() => {
    fetch("/data/letterboxd-reviews.json")
      .then((response) => response.json())
      .then((data: FilmReview[]) => {
        setReviews(data);
      });
  }, []);

  const groupedFilms = groupReviews(reviews);

  // 2. Display the data
  return (
    <section className="film-archive">
      <h2>film archive.</h2>
      <p>{reviews.length} reviews collected</p>
      <p>{groupedFilms.length} unique films</p>

      <div className="film-archive-list">
        {groupedFilms.slice(0, 5).map((film) => (
          <article key={`${film.title} (${film.year})`}>
            <h3>
              <button
                type="button"
                onClick={() => setSelectedReview(film.reviews[0])}
              >
                {film.title} ({film.year})
              </button>
            </h3>
            <p className="role">Directed by {film.director}</p>
            {film.reviews.length > 1 && <p>{film.reviews.length} reviews</p>}
          </article>
        ))}
      </div>

      {selectedReview && (
        <ReviewWindow
          title={selectedReview.title}
          director={selectedReview.director}
          year={selectedReview.year}
          review={selectedReview.text}
          onClose={() => setSelectedReview(null)}
        />
      )}
    </section>
  );
}

function groupReviews(reviews: FilmReview[]): FilmHistory[] {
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

export default FilmArchive;
