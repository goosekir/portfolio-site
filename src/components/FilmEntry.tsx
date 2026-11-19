type FilmEntryProps = {
  title: string;
  director: string;
  year: number;
  review?: string;
  onOpen?: () => void;
};

function FilmEntry({ title, director, year, onOpen }: FilmEntryProps) {
  return (
    <article className="film-entry">
      <div className="expandable-header">
        <div className="expandable-info">
          <h3>{title}</h3>
          <p className="role">
            Directed by {director} ({year})
          </p>
        </div>
        {onOpen ? (
          <button className="review-button" type="button" onClick={onOpen}>
            read review
          </button>
        ) : (
          <span className="review-status">not written yet</span>
        )}
      </div>
    </article>
  );
}

export default FilmEntry;
