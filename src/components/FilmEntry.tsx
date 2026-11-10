type FilmEntryProps = {
  title: string;
  director: string;
  year: number;
  review?: string;
  onOpen?: () => void;
};

function FilmEntry ({ title, director, year, review, onOpen }: FilmEntryProps) {
  return (
    <article className="film-entry">
      <h3>{title}</h3>
      <p className="role">Directed by {director} ({year})</p>
      {review && (<span>Review available</span>)}
      {onOpen && (
        <button type="button" onClick={onOpen}>
          Read review
        </button>
      )}
    </article>
  );
}

export default FilmEntry