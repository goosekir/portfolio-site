import { ideas } from "../data/ideas";
import { useState } from "react";
import ExpandButton from "../components/ExpandButton";

function Notebook() {
  const [expandedIdeaId, setExpandedIdeaId] = useState<string | null>(null);
  return (
    <section className="notebook">
      <h1>things that don't exist yet.</h1>
      <p>an archive of unfinished ideas and things i want to make.</p>
      {ideas.map((idea) => (
        <article key={idea.id}>
          <div className="expandable-header">
            <div className="notebook-entry__info">
              <h3>{idea.title}</h3>
              <p>
                {idea.category} · {idea.status}
              </p>
            </div>
            <ExpandButton
              expanded={expandedIdeaId === idea.id}
              onClick={() =>
                expandedIdeaId === idea.id
                  ? setExpandedIdeaId(null)
                  : setExpandedIdeaId(idea.id)
              }
            />
          </div>
          {expandedIdeaId === idea.id && (
            <p className="notebook-entry__description">{idea.description}</p>
          )}
        </article>
      ))}
    </section>
  );
}

export default Notebook;
