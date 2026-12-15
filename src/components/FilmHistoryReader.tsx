import { useState } from "react";
import { diffWordsWithSpace } from "diff";
import ReviewWindow from "./ReviewWindow";
import type { FilmHistory } from "../data/filmReviews";

type FilmHistoryReaderProps = {
  film: FilmHistory;
  onClose: () => void;
};

function FilmHistoryReader({ film, onClose }: FilmHistoryReaderProps) {
  const [selectedReviewIndex, setSelectedReviewIndex] = useState(0);

  const [compareMode, setCompareMode] = useState(false);
  const [compareReviewIndex, setCompareReviewIndex] = useState<number | null>(
    null,
  );

  const selectedReview = film.reviews[selectedReviewIndex];
  const comparisonReview =
    compareReviewIndex !== null ? film.reviews[compareReviewIndex] : null;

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

  return (
    <ReviewWindow
      title={selectedReview.title}
      director={selectedReview.director}
      year={selectedReview.year}
      review={selectedReview.text}
      onClose={onClose}
      differences={reviewDifferences}
    >
      {film.reviews.length > 1 && (
        <div className="review-history">
          <h3>review history.</h3>
          {film.reviews.map((review, index) => (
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
              {film.reviews.map((review, index) => (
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
  );
}

export default FilmHistoryReader;
