import { useState, useEffect } from "react";
import ReviewWindow from "./ReviewWindow";
import { diffWordsWithSpace } from "diff";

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
  const [selectedFilm, setSelectedFilm] = useState<FilmHistory | null>(null);
  const [selectedReviewIndex, setSelectedReviewIndex] = useState(0);

  const [compareMode, setCompareMode] = useState(false);

  const [compareReviewIndex, setCompareReviewIndex] = useState<number | null>(
    null,
  );

  // 1. Fetch the data
  useEffect(() => {
    fetch("/data/letterboxd-reviews.json")
      .then((response) => response.json())
      .then((data: FilmReview[]) => {
        setReviews(data);
      });
  }, []);

  const groupedFilms = groupReviews(reviews);
  const selectedReview = selectedFilm
    ? selectedFilm.reviews[selectedReviewIndex]
    : null;
  const comparisonReview =
    selectedFilm && compareReviewIndex !== null
      ? selectedFilm.reviews[compareReviewIndex]
      : null;

  const olderReview =
    selectedReviewIndex > (compareReviewIndex ?? 0)
      ? selectedReview
      : comparisonReview;
  const newerReview =
    selectedReviewIndex > (compareReviewIndex ?? 0)
      ? comparisonReview
      : selectedReview;
  const reviewDifferences =
    compareMode && olderReview && newerReview
      ? diffWordsWithSpace(olderReview.text, newerReview.text)
      : [];
      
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
                onClick={() => {
                  setSelectedFilm(film);
                  setSelectedReviewIndex(0);
                }}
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
          onClose={() => setSelectedFilm(null)}
          differences={reviewDifferences}
        >
          {selectedFilm && selectedFilm.reviews.length > 1 && (
            <div className="review-history">
              <h3>review history.</h3>
              {selectedFilm.reviews.map((review, index) => (
                <button
                  key={review.url}
                  type="button"
                  onClick={() => {
                    setSelectedReviewIndex(index);
                    setCompareMode(false);
                    setCompareReviewIndex(null);
                  }}
                  aria-pressed={selectedReviewIndex === index}
                >
                  {review.date} {review.rating}/5
                </button>
              ))}
              <button
                type="button"
                onClick={() => setCompareMode(!compareMode)}
                aria-pressed={compareMode}
              >
                {compareMode ? "Exit Comparison" : "Compare reviews"}
              </button>

              {compareMode && (
                <div className="compare-selector">
                  <p>Compare with:</p>
                  {selectedFilm.reviews.map((review, index) => (
                    <button
                      key={review.url}
                      type="button"
                      onClick={() => setCompareReviewIndex(index)}
                      aria-pressed={compareReviewIndex === index}
                      disabled={index === selectedReviewIndex}
                    >
                      {review.date} {review.rating}/5
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </ReviewWindow>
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
