import type { WordProblem } from '@/data/worksheetData';

interface Props {
  problem: WordProblem;
}

const WordProblemCard = ({ problem }: Props) => (
  <div
    className="flex-1 border border-gray-200 rounded bg-white p-2 flex flex-col gap-1"
    style={{ minWidth: 0 }}
  >
    <p className="text-[9pt] leading-snug" style={{ color: '#333', flexShrink: 0 }}>
      <span className="mr-1">{problem.emoji}</span>
      {problem.text}
    </p>
    {/* Working box - stretches */}
    <div className="w-full border border-dashed border-gray-300 rounded-sm flex-1" style={{ minHeight: 20 }} />
    {/* Answer line */}
    <div className="border-b-2 border-gray-800" style={{ minHeight: 14, flexShrink: 0 }} />
  </div>
);

export default WordProblemCard;
