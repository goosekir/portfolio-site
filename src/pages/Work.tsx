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

function Work() {
    return (
        <>
            <section className="hero">
                <p className="eyebrow">Los Angeles, CA</p>
                <div className="hero-content">
                    <h1>
                        Zakir
                        <br />
                        <span>Rizvi.</span>
                    </h1>
                    <p className="intro">
                        Computer Science student at CSUN interested in software
                        development and games.
                    </p>
                </div>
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
    );
}

export default Work;