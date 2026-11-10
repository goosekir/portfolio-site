import SpotifyNowPlaying from "../components/SpotifyNowPlaying";
import FilmEntry from "../components/FilmEntry.tsx";
import ReviewWindow from "../components/ReviewWindow.tsx";
import { useState } from "react";

type Film = {
  id: string;
  title: string;
  director: string;
  year: number;
  review?: string;
};

const films: Film[] = [
  {
    id: "chungking-express",
    title: "Chungking Express",
    director: "Wong Kar-wai",
    year: 1994,
    review: "temp rvw test"
  },

  {
    id: "i-saw-the-tv-glow",
    title: "I Saw the TV Glow",
    director: "Jane Schoenbrun",
    year: 2024,
  },
  {
    id: "all-that-jazz",
    title: "All That Jazz",
    director: "Bob Fosse",
    year: 1979,
  }
];

function Personal() {
    const [selectedFilmId, setSelectedFilmId] = useState<string | null>(null);

    const selectedFilm = films.find(
      (film) => film.id === selectedFilmId
    );

    return (
        <>
            <section className="hero">
              <p className="eyebrow">a little about me</p>
              <h1>
                hey,
                <br />
                <span>i’m zak.</span>
              </h1>
              <p className="intro">
                i like games, music, movies, and making things.
              </p>
            </section>

            <section className="section">
              <h2>Games</h2>
              <p className="section-copy">
                a few that mean a lot to me.
              </p>

              <div className="game-list">
                {["NieR", "Kingdom Hearts", "Metal Gear", "Bloodborne"].map(
                  (game) => (
                    <h3 key={game}>{game}</h3>
                  ),
                )}
              </div>
            </section>

            <section className="section">
              <h2>Films</h2>

              {films.map((film) => (
                <FilmEntry
                    key = {film.id} 
                    title = {film.title} 
                    director = {film.director} 
                    year = {film.year} 
                    review = {film.review}
                    onOpen = {film.review ? () => setSelectedFilmId(film.id) : undefined}
                />
              ))}
            </section>

            {selectedFilm?.review && (
              <ReviewWindow
                title={selectedFilm.title}
                director={selectedFilm.director}
                year={selectedFilm.year}
                review={selectedFilm.review}
                onClose={() => setSelectedFilmId(null)}
              />
            )}

            <div className="music-section">
                <SpotifyNowPlaying />
            </div>
        </>
    )
}

export default Personal;