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

type ArtworkMode = "posters" | "backdrops";

const languageNames = new Intl.DisplayNames(["en"], {
  type: "language",
});

function ArtworkPicker() {
  const [options, setOptions] = useState<ArtworkOptions | null>(null);
  const [selectedPoster, setSelectedPoster] = useState<string | null>(null);
  const [selectedLanguage, setSelectedLanguage] = useState<string>("all");
  const [artworkMode, setArtworkMode] = useState<ArtworkMode>("posters");
  const [selectedBackdrop, setSelectedBackdrop] = useState<string | null>(null);

  useEffect(() => {
    fetch("/data/artwork-options/11220.json")
      .then((response) => response.json())
      .then((data: ArtworkOptions) => setOptions(data));
  }, []);

  const currentArtwork = options?.[artworkMode] ?? [];

  const availableLanguages = [
    ...new Set(currentArtwork.map((artwork) => artwork.iso_639_1)),
  ];

  const filteredArtwork = currentArtwork.filter(
    (artwork) =>
      selectedLanguage === "all" ||
      (artwork.iso_639_1 ?? "none") === selectedLanguage,
  );

  const selectedArtwork =
    artworkMode === "posters" ? selectedPoster : selectedBackdrop;

  function selectArtwork(filePath: string) {
    if (artworkMode === "posters") {
      setSelectedPoster(selectedPoster === filePath ? null : filePath);
    } else {
      setSelectedBackdrop(selectedBackdrop === filePath ? null : filePath);
    }
  }

  return (
    <section className="artwork-picker">
      <h2>artwork selection.</h2>

      <div className="artwork-mode">
        <button
          type="button"
          className="posters"
          onClick={() => {
            setSelectedLanguage("all");
            setArtworkMode("posters");
          }}
          aria-pressed={artworkMode === "posters"}
        >
          posters
        </button>

        <button
          type="button"
          className="backdrops"
          onClick={() => {
            setSelectedLanguage("all");
            setArtworkMode("backdrops");
          }}
          aria-pressed={artworkMode === "backdrops"}
        >
          backdrops
        </button>
      </div>

      <select
        aria-label="artwork language"
        value={selectedLanguage}
        onChange={(event) => {
          setSelectedLanguage(event.target.value);
        }}
      >
        <option value="all"> all languages</option>
        {availableLanguages.map((language) => (
          <option key={language ?? "none"} value={language ?? "none"}>
            {language ? languageNames.of(language) : "textless"}
          </option>
        ))}
      </select>

      <p>
        Showing {filteredArtwork.length} {artworkMode}
      </p>

      <div className={`artwork-grid artwork-grid--${artworkMode}`}>
        {filteredArtwork.map((artwork) => (
          <article key={artwork.file_path}>
            <button
              type="button"
              className="artwork-option"
              onClick={() => selectArtwork(artwork.file_path)}
              aria-pressed={selectedArtwork === artwork.file_path}
            >
              <img
                src={`https://image.tmdb.org/t/p/w342${artwork.file_path}`}
                alt={
                  artworkMode === "posters"
                    ? "Alternative film poster"
                    : "Alternative film backdrop"
                }
                width={180}
                loading="lazy"
              />
            </button>
          </article>
        ))}
      </div>
      <p>Selected poster: {selectedPoster ?? "None"}</p>
      <p>Selected backdrop: {selectedBackdrop ?? "None"}</p>
    </section>
  );
}

export default ArtworkPicker;
