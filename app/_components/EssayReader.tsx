export default function EssayReader({
  title,
  pdf,
  compact = false,
}: {
  title: string;
  pdf: string;
  compact?: boolean;
}) {
  return (
    <div className={"essayReader" + (compact ? " compact" : "")}>
      <div className="essayReaderBar">
        <p className="label">Full essay</p>
        <a href={pdf} target="_blank" rel="noopener">
          Open PDF ↗
        </a>
      </div>
      <iframe src={`${pdf}#view=FitH`} title={`${title} PDF`} />
    </div>
  );
}
