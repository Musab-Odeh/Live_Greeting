interface NameListProps {
  names: string[];
}

export function NameList({ names }: NameListProps) {
  if (names.length === 0) {
    return null;
  }

  return (
    <section className="name-list-section" aria-label="Added names">
      <h3 className="name-list-heading">ADDED NAMES ({names.length})</h3>

      <ul className="name-list">
        {names.map((personName, index) => (
          <li className="name-list-item" key={`${personName}-${index}`}>
            <span className="name-list-text">{personName}</span>
            <span className="name-list-index">#{index + 1}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}