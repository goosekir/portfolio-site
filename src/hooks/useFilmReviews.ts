import { useState, useEffect } from "react"; 
import { groupReviews, type FilmReview } from "../data/filmReviews";

export function useFilmReviews() {
  const [reviews, setReviews] = useState<FilmReview[]>([]);

  useEffect(() => {
    fetch("/data/letterboxd-reviews.json")
      .then((response) => response.json())
      .then((data: FilmReview[]) => {
        setReviews(data);
      });
  }, []);

  const groupedFilms = groupReviews(reviews);

  return { reviews, groupedFilms };
}