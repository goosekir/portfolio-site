type GameScrapbookProps = {
  title: string;
  description: string;
  image?: string;
  onClose: () => void;
};

function GameScrapbook({
  title,
  description,
  image,
  onClose,
}: GameScrapbookProps) {
  return (
    <section className="game-scrapbook">
      <h2>{title}</h2>
      <p>{description && <span>Scrapbook available</span>}</p>
      {onClose && (
        <button type="button" onClick={onClose}>
          Close
        </button>
      )}
    </section>
  );
}

export default GameScrapbook;
