/**
 * Formats editorial structure without rewriting the health guidance.
 * Recognizes explicitly labelled neonatal tests and age-based vaccine entries.
 * Existing paragraphs and line breaks are preserved for all other prose.
 */
const labelledStart = /^(?:Teste (?:do|da) (?:Pezinho|Orelhinha|Olhinho|Coraçãozinho|Linguinha):|Ao nascer:|\d+ meses?:)/i;
const labelledBoundary = /(?<=[.!?])\s+(?=(?:Teste (?:do|da) (?:Pezinho|Orelhinha|Olhinho|Coraçãozinho|Linguinha):|Ao nascer:|\d+ meses?:))/gi;
const bullet = /^\s*[-•*]\s+/;

export default function GuidanceText({ text }: { text: string }) {
  const normalized = text.trim();
  if (!normalized) return null;
  const lines = normalized.split(/\r?\n/).filter((line) => line.trim());
  if (lines.length > 1 && lines.every((line) => bullet.test(line))) {
    return <ul className="guidance-list">{lines.map((line, index) => <li key={index}>{line.replace(bullet, "")}</li>)}</ul>;
  }
  if (labelledStart.test(normalized)) {
    const entries = normalized.split(labelledBoundary);
    if (entries.length > 1 && entries.every((entry) => labelledStart.test(entry))) {
      return (
        <ul className="guidance-list">
          {entries.map((entry, index) => {
            const colon = entry.indexOf(":");
            return <li key={index}><strong>{entry.slice(0, colon + 1)}</strong>{entry.slice(colon + 1)}</li>;
          })}
        </ul>
      );
    }
  }
  const paragraphs = normalized.split(/\r?\n\s*\r?\n/);
  return <>{paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</>;
}
