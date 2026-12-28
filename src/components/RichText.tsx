import type { RichRun } from '../types/exam';

interface RichTextProps {
  runs: RichRun[];
  className?: string;
}

export function RichText({ runs, className = '' }: RichTextProps) {
  return (
    <span className={className}>
      {runs.map((run, idx) => {
        if (run.sup) {
          return (
            <sup
              key={idx}
              className="font-mono-num mr-0.5 text-[0.68em] font-semibold text-sky-300/90 align-super select-none"
            >
              {run.text}
            </sup>
          );
        }

        let content = <>{run.text}</>;
        if (run.underline) content = <u className="underline underline-offset-4">{content}</u>;
        if (run.italic) content = <em className="italic">{content}</em>;
        if (run.bold) content = <strong className="font-bold text-white">{content}</strong>;

        return (
          <span key={idx} lang={run.lang === 'en-US' ? 'en' : undefined}>
            {content}
          </span>
        );
      })}
    </span>
  );
}
