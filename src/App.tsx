import { useState } from "react";
import SpotifyNowPlaying from "./components/SpotifyNowPlaying";
import "./index.css";

const projects = [
  {
    name: "Computerized Voting System",
    description:
      "A voting platform with token-based authentication and MongoDB validation.",
    url: "https://github.com/goosekir/Computerized-Voting-System",
  },
  {
    name: "CSUN MERN Chat App",
    description:
      "A real-time chat app with authentication and live messaging.",
    url: "https://github.com/mattres2001/csun-mern-chat-app",
  },
];

const experience = [
  {
    company: "Thanks A Ton",
    role: "Social Media / SEO / Web Intern",
  },
  {
    company: "Anthos Capital",
    role: "Venture Scout",
  },
  {
    company: "Topanga Social",
    role: "Cashier",
  },
];

function App() {
  const [page, setPage] = useState<"work" | "personal">("work");

  return (
    <div className="site" id="top">
      <header className="header">
        <a className="name" href="#top">
          Zakir Rizvi
        </a>

        <nav className="page-switch" aria-label="Website sections">
          <button
            type="button"
            aria-pressed={page === "work"}
            onClick={() => setPage("work")}
          >
            work
          </button>

          <button
            type="button"
            aria-pressed={page === "personal"}
            onClick={() => setPage("personal")}
          >
            personal
          </button>
        </nav>

        <a className="header-contact" href="#contact">
          contact ↗
        </a>
      </header>

      <main>
        {page === "work" ? (
          <>
            <section className="hero">
              <p className="eyebrow">Los Angeles, CA</p>
              <h1>
                Zakir
                <br />
                <span>Rizvi.</span>
              </h1>
              <p className="intro">
                Computer Science student at CSUN interested in software
                development and games.
              </p>
            </section>

            <nav className="section-nav" aria-label="Work sections">
              <a href="#projects">projects</a>
              <a href="#experience">experience</a>
              <a href="#playtesting">playtesting</a>
              <a href="#contact">contact</a>
            </nav>

            <section className="section" id="projects">
              <h2>Projects</h2>

              <div className="project-grid">
                {projects.map((project) => (
                  <a
                    className="project-card"
                    href={project.url}
                    key={project.name}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <h3>{project.name}</h3>
                    <p>{project.description}</p>
                    <span className="project-link">View on GitHub ↗</span>
                  </a>
                ))}
              </div>
            </section>

            <section className="section" id="experience">
              <h2>Experience</h2>

              {experience.map((job) => (
                <article className="entry" key={job.company}>
                  <h3>{job.company}</h3>
                  <p>{job.role}</p>
                </article>
              ))}
            </section>

            <section className="section" id="playtesting">
              <h2>Playtesting</h2>

              <article className="entry">
                <h3>Square Enix</h3>
                <p className="role">Playtest participant</p>
                <p>
                  Participated in gameplay testing and provided feedback on
                  the player experience.
                </p>
              </article>

              <article className="entry">
                <h3>NetEase Games</h3>
                <p className="role">Playtest participant</p>
                <p>
                  Participated in gameplay testing and structured feedback
                  sessions.
                </p>
              </article>
            </section>
          </>
        ) : (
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
          </>
        )}

        <div className="music-section">
          <SpotifyNowPlaying />
        </div>
      </main>

      <footer id="contact">
        <h2>Contact</h2>

        <a className="email" href="mailto:s.zakir.a.rizvi@gmail.com">
          s.zakir.a.rizvi@gmail.com ↗
        </a>

        <div className="footer-links">
          <a
            href="https://github.com/goosekir"
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>
          <a
            href="https://linkedin.com/in/zakir-rizvi"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </div>
  );
}

export default App;