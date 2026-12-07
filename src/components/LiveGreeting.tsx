interface LiveGreetingProps {
  name: string;
}

export function LiveGreeting({ name }: LiveGreetingProps) {
  const trimmedName = name.trim();

  if (trimmedName.length === 0) {
    return null;
  }

  return (
    <h2 className="live-greeting">
      Hello, <span className="live-greeting-name">{trimmedName}</span>!
    </h2>
  );
}