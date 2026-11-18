import { ideas } from "../data/ideas";

function Notebook() {
  return (
    <section className="notebook">
      <h1>things that don't exist yet.</h1>
      <p>an archive of unfinished ideas and things i want to make.</p>
      {ideas.map((idea) => (
        <article key={idea.id}>
          <h3>{idea.title}</h3>

          <p>
            {idea.description} · {idea.category} · {idea.status}
          </p>
        </article>
      ))}
    </section>
  );
}

export default Notebook;
