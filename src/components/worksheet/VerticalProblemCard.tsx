import type { VerticalProblem } from '@/data/worksheetData';

const OP_MAP: Record<string, string> = {
  '+': '+',
  '-': '−',
  '*': '×',
  '/': '÷',
};

interface Props {
  problem: VerticalProblem;
  digitCount: number;
}

const VerticalProblemCard = ({ problem, digitCount }: Props) => {
  const topStr = String(problem.top);
  const botStr = String(problem.bot);
  const maxLen = Math.max(topStr.length, botStr.length);
  const padTop = topStr.padStart(maxLen, ' ');
  const padBot = botStr.padStart(maxLen, ' ');

  const fontSize = '12pt';

  return (
    <div
      className="relative flex flex-col items-center border border-gray-200 rounded bg-white"
      style={{ padding: '3px 4px', minWidth: 0, flex: '1 1 0%' }}
    >
      {/* Working space - stretches to fill */}
      <div
        className="w-full border border-dashed border-gray-300 rounded-sm flex-1"
        style={{ minHeight: digitCount === 1 ? 16 : 20 }}
      />

      {/* Top number */}
      <div
        className="w-full text-right font-mono font-bold tracking-wider"
        style={{ fontSize, lineHeight: 1.3, paddingRight: 2, flexShrink: 0 }}
      >
        {padTop.split('').map((ch, i) => (
          <span key={i} style={{ display: 'inline-block', width: 14, textAlign: 'center' }}>
            {ch === ' ' ? '\u00A0' : ch}
          </span>
        ))}
      </div>

      {/* Operator + bottom number */}
      <div
        className="w-full flex items-center font-mono font-bold"
        style={{ fontSize, lineHeight: 1.3, flexShrink: 0 }}
      >
        <span style={{ width: 14, textAlign: 'center', color: '#6C3AED' }}>
          {OP_MAP[problem.op] || problem.op}
        </span>
        <div className="flex-1 text-right" style={{ paddingRight: 2 }}>
          {padBot.split('').map((ch, i) => (
            <span key={i} style={{ display: 'inline-block', width: 14, textAlign: 'center' }}>
              {ch === ' ' ? '\u00A0' : ch}
            </span>
          ))}
        </div>
      </div>

      {problem.unit && (
        <div className="absolute right-1 bottom-1 text-[8pt] text-gray-500 font-sans">
          {problem.unit}
        </div>
      )}

      {/* Divider line */}
      <div className="w-full border-t-2 border-gray-800" style={{ marginTop: 2, flexShrink: 0 }} />

      {/* Answer space - stretches to fill */}
      <div className="w-full flex-1" style={{ minHeight: digitCount === 1 ? 14 : 18 }} />
    </div>
  );
};

export default VerticalProblemCard;
