interface HistoryEntry {
  expression: string;
  result: number;
}

interface Props {
  history: HistoryEntry[];
}

export function HistoryList({ history }: Props) {
  if (history.length === 0) {
    return <p>Sin operaciones aún</p>;
  }

  return (
    <div className="history">
      <h2>Historial</h2>

      <ul>
        {history.map((entry, index) => (
          <li key={`${entry.expression}-${entry.result}-${index}`}>
  {entry.expression} = {entry.result}
</li>
        ))}
      </ul>
    </div>
  );
}