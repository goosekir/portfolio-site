import { useState, type ReactNode } from "react";
import type { Change } from "diff";

type ReviewWindowProps = {
  title: string;
  director: string;
  year: number;
  review: string;
  onClose: () => void;
  children?: ReactNode;
  differences?: Change[];
};

function ReviewWindow({
  title,
  director,
  year,
  review,
  onClose,
  children,
  differences,
}: ReviewWindowProps) {
  const [mode, setMode] = useState<"compact" | "expanded" | "full">("compact");
  const words = review.trim().split(/\s+/);
  const wordLimit = mode === "compact" ? 80 : words.length;
  const visibleReview =
    words.length > wordLimit
      ? words.slice(0, wordLimit).join(" ") + "..."
      : review;
  const paragraphs = visibleReview.split(/\n\s*\n/);
  function cycleMode() {
    switch (mode) {
      case "compact":
        setMode("expanded");
        break;
      case "expanded":
        setMode("full");
        break;
      case "full":
        setMode("compact");
        break;
    }
  }

  let buttonLabel: string;

  if (mode === "compact") {
    buttonLabel = "Expand Review";
  } else if (mode === "expanded") {
    buttonLabel = "Open Full Reader";
  } else {
    buttonLabel = "Collapse";
  }

  const isComparing = differences && differences.length > 0;

  return (
    <section className={`review-window review-window--${mode}`}>
      <div className="review-window__header">
        <h2>{title}</h2>
        <p className="role">
          Directed by {director} ({year})
        </p>
      </div>

      {children}

      <div
        className={`review-window__body ${isComparing ? "review-window__body--comparison" : ""}`}
      >
        {isComparing
          ? differences.map((part, index) => {
              if (part.removed) {
                return <del key={index}>{part.value}</del>;
              }

              if (part.added) {
                return <ins key={index}>{part.value}</ins>;
              }

              return <span key={index}>{part.value}</span>;
            })
          : paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
      </div>

      <div className="review-window__footer">
        <button type="button" onClick={onClose}>
          Close
        </button>
        <button type="button" onClick={cycleMode}>
          {buttonLabel}
        </button>
      </div>
    </section>
  );
}

export default ReviewWindow;
