import { useState, useEffect } from "react";

type ArtworkImage = {
  file_path: string;
  iso_639_1: string | null;
  width: number;
  height: number;
  aspect_ratio: number;
  vote_average: number;
  vote_count: number;
};

type ArtworkOptions = {
  posters: ArtworkImage[];
  backdrops: ArtworkImage[];
};

function ArtworkPicker() {
  const [options, setOptions] = useState<ArtworkOptions | null>(null);
  /*const [selectedPoster, setSelectedPoster] = useState<string | null>(null); */

  useEffect(() => {
    fetch("/data/artwork-options/11220.json")
      .then((response) => response.json())
      .then((data: ArtworkOptions) => setOptions(data));
  }, []);

  const frenchPosters =
    options?.posters.filter((poster) => poster.iso_639_1 === "fr") ?? [];

  return (
    <section className="artwork-picker">
      <h2>artwork selection.</h2>
      <p>Available posters: {options?.posters.length ?? 0}</p>
      <p>Available backdrops: {options?.backdrops.length ?? 0}</p>

      <div className="artwork-grid">
        {frenchPosters.map((poster) => (
          <article key={poster.file_path}>
            <img
              src={`https://image.tmdb.org/t/p/w342${poster.file_path}`}
              alt="Alternative film poster"
              width={180}
              loading="lazy"
            />
          </article>
        ))}
      </div>
    </section>
  );
}

export default ArtworkPicker;
