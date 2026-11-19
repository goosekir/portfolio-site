type ExpandButtonProps = {
  expanded: boolean;
  onClick: () => void;
};

function ExpandButton({ expanded, onClick }: ExpandButtonProps) {
  return (
    <button
      type="button"
      className="expand-button"
      aria-expanded={expanded}
      onClick={onClick}
    >
      {expanded ? "Collapse" : "Expand"}
    </button>
  );
}

export default ExpandButton;
