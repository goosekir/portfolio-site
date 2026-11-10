type ReviewWindowProps = {
  title: string;
  director: string;
  year: number;
  review: string;
  onClose: () => void;
};

function ReviewWindow({ title, director, year, review, onClose }: ReviewWindowProps) {
  return (
    <section className="review-window">
        <h2>{title}</h2>
        <p className="role">Directed by {director} ({year})</p>
        <p>{review}</p>
        <button type="button" onClick={onClose}>
            Close
        </button>
    </section>
  );
}

export default ReviewWindow;