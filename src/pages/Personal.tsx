import SpotifyNowPlaying from "../components/SpotifyNowPlaying";

function Personal() {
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

              <div className="entry">
                <h3>Chungking Express</h3>
              </div>
              <div className="entry">
                <h3>The Truman Show</h3>
              </div>
              <div className="entry">
                <h3>All That Jazz</h3>
              </div>
            </section>

            <div className="music-section">
                <SpotifyNowPlaying />
            </div>
        </>
    )
}

export default Personal;