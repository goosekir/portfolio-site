import { useState } from "react";
import { type FilmReview, type FilmHistory } from "../data/filmReviews";

type FilmArchiveProps = {
  reviews: FilmReview[];
  groupedFilms: FilmHistory[];
  onOpenFilm: (film: FilmHistory) => void;
};

type SortOption = "recent" | "rating" | "alphabetical" | "newest" | "oldest";
type RatingFilter = "all" | number;

function FilmArchive({ reviews, groupedFilms, onOpenFilm }: FilmArchiveProps) {
  /*state var*/
  const [searchQuery, setSearchQuery] = useState("");

  const [sortOption, setSortOption] = useState<SortOption>("recent");

  const [ratingFilter, setRatingFilter] = useState<RatingFilter>("all");
  const ratingOptions = [5, 4.5, 4, 3.5, 3, 2.5, 2, 1.5, 1, 0.5];

  const [currentPage, setCurrentPage] = useState(1);
  const filmsPerPage = 12;

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredFilms = groupedFilms.filter((film) => {
    const matchesSearch =
      film.title.toLowerCase().includes(normalizedQuery) ||
      film.director.toLowerCase().includes(normalizedQuery) ||
      film.year.toString().includes(normalizedQuery);

    const matchesRating =
      ratingFilter === "all" || film.reviews[0].rating === ratingFilter;

    return matchesSearch && matchesRating;
  });
  const sortedFilms = [...filteredFilms].sort((a, b) => {
    switch (sortOption) {
      case "recent":
        return b.reviews[0].date.localeCompare(a.reviews[0].date);
      case "rating":
        return b.reviews[0].rating - a.reviews[0].rating;
      case "alphabetical":
        return a.title.localeCompare(b.title);
      case "newest":
        return b.year - a.year;
      case "oldest":
        return a.year - b.year;
      default:
        return 0;
    }
  });

  const totalPages = Math.ceil(sortedFilms.length / filmsPerPage);
  const startIndex = (currentPage - 1) * filmsPerPage;
  const endIndex = filmsPerPage + startIndex;

  const paginatedFilms = sortedFilms.slice(startIndex, endIndex);

  // 2. Display the data
  return (
    <section className="film-archive">
      <h2>film archive.</h2>
      <p>{reviews.length} reviews collected</p>
      <p>{groupedFilms.length} unique films</p>

      <div className="film-archive-list">
        {paginatedFilms.map((film) => (
          <article key={`${film.title} (${film.year})`}>
            <h3>
              <button type="button" onClick={() => onOpenFilm(film)}>
                {film.title} ({film.year})
              </button>
            </h3>
            <p className="role">Directed by {film.director}</p>
            {film.reviews.length > 1 && <p>{film.reviews.length} reviews</p>}
          </article>
        ))}
      </div>

      {currentPage <= totalPages && (
        <div className="film-archive-pagination">
          <span>
            Showing {startIndex + 1}-{Math.min(endIndex, sortedFilms.length)} of{" "}
            {sortedFilms.length} films
          </span>
          <button
            type="button"
            onClick={() => setCurrentPage((prev) => prev - 1)}
            disabled={currentPage === 1}
          >
            Previous
          </button>

          <span>
            {currentPage} / {totalPages}
          </span>

          <button
            type="button"
            onClick={() => setCurrentPage((prev) => prev + 1)}
            disabled={currentPage >= totalPages}
          >
            Next
          </button>
        </div>
      )}

      <input
        type="search"
        placeholder="Search films, directors, years..."
        value={searchQuery}
        onChange={(event) => {
          setSearchQuery(event.target.value);
          setCurrentPage(1);
        }}
        className="film-archive-search"
      />

      {normalizedQuery && (
        <p className="film-archive-result-count">
          {filteredFilms.length} films found
        </p>
      )}
      {filteredFilms.length === 0 && (
        <p className="film-archive-result-count">no films match your search</p>
      )}

      <select
        className="film-archive-sort"
        value={sortOption}
        onChange={(event) => {
          setSortOption(event.target.value as SortOption);
          setCurrentPage(1);
        }}
      >
        <option value="recent">Recently reviewed</option>
        <option value="rating">Highest rated</option>
        <option value="alphabetical">Alphabetical (A-Z)</option>
        <option value="newest">Newest releases</option>
        <option value="oldest">Oldest releases</option>
      </select>

      <select
        className="film-archive-rating"
        value={ratingFilter}
        onChange={(event) => {
          const value = event.target.value;
          setRatingFilter(value === "all" ? "all" : Number(value));
          setCurrentPage(1);
        }}
      >
        <option value="all">All ratings</option>
        {ratingOptions.map((rating) => (
          <option key={rating} value={rating}>
            {rating}/5
          </option>
        ))}
      </select>
    </section>
  );
}

export default FilmArchive;
