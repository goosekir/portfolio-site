import { useState } from "react";
import { useFilmReviews } from "../hooks/useFilmReviews";
import SpotifyNowPlaying from "../components/SpotifyNowPlaying";
import FilmEntry from "../components/FilmEntry.tsx";
import FilmHistoryReader from "../components/FilmHistoryReader.tsx";
import ExpandButton from "../components/ExpandButton.tsx";
import FilmArchive from "../components/FilmArchive";
import { featuredFilms } from "../data/films";
import type { FilmHistory } from "../data/filmReviews";
import ArtworkPicker from "../components/ArtworkPicker.tsx";
import { games } from "../data/games";

function Personal() {
  const { reviews, groupedFilms } = useFilmReviews();

  const featuredFilmHistories = featuredFilms
    .map((featuredFilm) => {
      const history = groupedFilms.find(
        (film) =>
          film.title === featuredFilm.title && film.year === featuredFilm.year,
      );
      return { id: featuredFilm.id, history };
    })
    .filter(
      (film): film is { id: string; history: FilmHistory } =>
        film.history !== undefined,
    );

  const [selectedFilm, setSelectedFilm] = useState<FilmHistory | null>(null);

  const [selectedGameId, setSelectedGameId] = useState<string | null>(null);
  const [scrapbookGameId, setScrapbookGameId] = useState<string | null>(null);
  const scrapbookGame = games.find((game) => game.id === scrapbookGameId);

  return (
    <>
      <section className="hero">
        <p className="eyebrow">a little about me</p>
        <h1>
          hey,
          <br />
          <span>i’m zak.</span>
        </h1>
        <p className="intro">i like games, music, movies, and making things.</p>
      </section>

      <section className="section">
        <h2>Games</h2>
        <p className="section-copy">a few that mean a lot to me.</p>

        <div className="game-list">
          {games.map((game) => (
            <article key={game.id}>
              <div className="expandable-header">
                <div className="expandable-info">
                  <h3>{game.title}</h3>
                  <p>
                    {game.director} · {game.developer} · {game.year}
                  </p>
                </div>

                <ExpandButton
                  expanded={selectedGameId === game.id}
                  onClick={() =>
                    selectedGameId === game.id
                      ? setSelectedGameId(null)
                      : setSelectedGameId(game.id)
                  }
                />
              </div>
              {selectedGameId === game.id && (
                <div className="game-details">
                  <p>{game.description}</p>

                  <button
                    type="button"
                    onClick={() => setScrapbookGameId(game.id)}
                  >
                    Open personal notes
                  </button>
                </div>
              )}
            </article>
          ))}
        </div>

        {scrapbookGame && (
          <div className="game-scrapbook">
            <h2>{scrapbookGame.title}</h2>
            <p>{scrapbookGame.description}</p>
            <button type="button" onClick={() => setScrapbookGameId(null)}>
              Close Scrapbook
            </button>
          </div>
        )}
      </section>

      <section className="section">
        <h2>Films</h2>

        {featuredFilmHistories.map((film) => (
          <FilmEntry
            key={film.id}
            title={film.history.title}
            director={film.history.director}
            year={film.history.year}
            review={film.history.reviews[0].text}
            onOpen={() => setSelectedFilm(film.history)}
          />
        ))}
      </section>

      {selectedFilm && (
        <FilmHistoryReader
          key={`${selectedFilm.title} (${selectedFilm.year})`}
          film={selectedFilm}
          onClose={() => setSelectedFilm(null)}
        />
      )}

      <FilmArchive
        reviews={reviews}
        groupedFilms={groupedFilms}
        onOpenFilm={setSelectedFilm}
      />

      <ArtworkPicker />

      <div className="music-section">
        <SpotifyNowPlaying />
      </div>
    </>
  );
}

export default Personal;
