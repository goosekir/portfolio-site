import { useState, useEffect } from "react";
import "./index.css";
import Work from "./pages/Work";
import Personal from "./pages/Personal";
import Notebook from "./pages/Notebook";

function App() {
  const [page, setPage] = useState<"work" | "personal" | "notebook">("work");
  const [shuffleEnabled, setShuffleEnabled] = useState(() => {
    const savedPreference = localStorage.getItem("animation-preference");

    if (savedPreference !== null) {
      return savedPreference === "on";
    }

    return true;
  });
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page]);
  useEffect(() => {
    localStorage.setItem("animation-preference", shuffleEnabled ? "on" : "off");
  }, [shuffleEnabled]);

  return (
    <div className="site" id="top" data-shuffle={shuffleEnabled ? "on" : "off"}>
      <header className="header">
        <a className="name" href="#top" onClick={() => setPage("work")}>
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
          <Work />
        ) : page === "personal" ? (
          <Personal />
        ) : (
          <Notebook />
        )}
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
          <button
            type="button"
            className="shuffle-toggle"
            aria-pressed={shuffleEnabled}
            onClick={() => setShuffleEnabled(!shuffleEnabled)}
          >
            animation: {shuffleEnabled ? "on" : "off"}
          </button>

          <button
            type="button"
            className="archive-link"
            aria-label="Open project notebook"
            onClick={() => setPage("notebook")}
          >
            ...
          </button>
        </div>
      </footer>
    </div>
  );
}

export default App;
