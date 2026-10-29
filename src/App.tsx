import { useState } from "react";
import "./index.css";
import Work from "./pages/Work";
import Personal from "./pages/Personal";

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
        {page === "work" ? <Work /> : <Personal />}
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