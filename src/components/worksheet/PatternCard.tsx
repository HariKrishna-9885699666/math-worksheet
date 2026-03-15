import type { PatternProblem } from '@/data/worksheetData';

interface Props {
  problem: PatternProblem;
}

const PatternCard = ({ problem }: Props) => (
  <div className="flex-1 border border-gray-200 rounded bg-white p-2 flex flex-col gap-1" style={{ minWidth: 0 }}>
    <div className="flex items-center justify-center gap-1.5 flex-wrap">
      {problem.sequence.map((item, i) => {
        const isBlank = item === '?' || i === problem.blankIndex;
        return (
          <div key={i} className="flex items-center gap-1">
            {isBlank ? (
              <div
                className="border-2 border-dashed border-gray-400 rounded flex items-center justify-center bg-gray-50"
                style={{
                  width: problem.type === 'number' ? 32 : 28,
                  height: problem.type === 'number' ? 28 : 28,
                }}
              >
                <span className="text-[8pt] text-gray-400">?</span>
              </div>
            ) : (
              <div
                className="flex items-center justify-center rounded"
                style={{
                  width: problem.type === 'number' ? 32 : 28,
                  height: problem.type === 'number' ? 28 : 28,
                  backgroundColor: problem.type === 'number' ? '#f0f0ff' : 'transparent',
                  border: problem.type === 'number' ? '1px solid #d0d0e0' : 'none',
                }}
              >
                <span className={problem.type === 'number' ? 'text-[9pt] font-bold' : 'text-[14pt]'} style={{ color: '#333' }}>
                  {item}
                </span>
              </div>
            )}
            {i < problem.sequence.length - 1 && (
              <span className="text-[7pt] text-gray-300">→</span>
            )}
          </div>
        );
      })}
    </div>
    {/* Answer line */}
    <div className="flex items-center gap-1 mt-auto">
      <span className="text-[8pt] text-gray-500">Answer:</span>
      <div className="flex-1 border-b-2 border-gray-800" style={{ minHeight: 12 }} />
    </div>
  </div>
);

export default PatternCard;
