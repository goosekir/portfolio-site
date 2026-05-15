import SpotifyNowPlaying from "./components/SpotifyNowPlaying";

function App() {
  return (
    <div style={{
      fontFamily: "system-ui, sans-serif",
      padding: "40px",
      maxWidth: "900px",
      margin: "0 auto",
      lineHeight: "1.6"
    }}>
      
      {/* HERO */}
      <h1 style={{ fontSize: "40px", marginBottom: "10px" }}>
        Zakir Rizvi
      </h1>
      <p style={{ fontSize: "18px", color: "#888" }}>
        Computer Science student building clean, practical, and creative systems.
      </p>

      <hr style={{ margin: "30px 0" }} />

      {/* PROJECTS */}
      <h2>Projects</h2>

      <div style={{ marginTop: "20px" }}>
        <h3>Computerized Voting System</h3>
        <p>
          Secure voting platform with token-based authentication and MongoDB validation.
        </p>
        <a href="https://github.com/goosekir/Computerized-Voting-System" target="_blank" rel ="noreferrer">
          View on GitHub
        </a>
      </div>

      <div style={{ marginTop: "20px" }}>
        <h3>CSUN MERN Chat App</h3>
        <p>
          Real-time chat app with authentication and live messaging.
        </p>
        <a href="https://github.com/mattres2001/csun-mern-chat-app" target="_blank" rel ="noreferrer">
          View on GitHub
        </a>
      </div>

      <hr style={{ margin: "30px 0" }} />

      <SpotifyNowPlaying />

      {/* CONTACT */}
      <h2>Contact</h2>
      <p>
        Email: s.zakir.a.rizvi@gmail.com</p>
      <p>
        GitHub: <a href="https://github.com/goosekir" target="_blank" rel="noreferrer">github.com/goosekir</a>
      </p>
      <p>
        LinkedIn: <a href="https://linkedin.com/in/zakir-rizvi" target="_blank" rel="noreferrer">linkedin.com/in/zakir-rizvi</a>
      </p>

    </div>
  );
}

export default App;