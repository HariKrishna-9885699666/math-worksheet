import type { FractionProblem } from '@/data/worksheetData';

interface Props {
  problem: FractionProblem;
}

const FractionCircle = ({ totalParts, shadedParts }: { totalParts: number; shadedParts: number }) => {
  const size = 60;
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 2;

  const slices = [];
  for (let i = 0; i < totalParts; i++) {
    const startAngle = (i * 360) / totalParts - 90;
    const endAngle = ((i + 1) * 360) / totalParts - 90;
    const startRad = (startAngle * Math.PI) / 180;
    const endRad = (endAngle * Math.PI) / 180;

    const x1 = cx + r * Math.cos(startRad);
    const y1 = cy + r * Math.sin(startRad);
    const x2 = cx + r * Math.cos(endRad);
    const y2 = cy + r * Math.sin(endRad);

    const largeArc = 360 / totalParts > 180 ? 1 : 0;
    const d = `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`;

    slices.push(
      <path
        key={i}
        d={d}
        fill={i < shadedParts ? '#6C3AED' : 'white'}
        stroke="#333"
        strokeWidth="1"
      />
    );
  }

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      {slices}
    </svg>
  );
};

const FractionRectangle = ({ totalParts, shadedParts }: { totalParts: number; shadedParts: number }) => {
  const width = 64;
  const height = 40;
  const partWidth = width / totalParts;

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      {Array.from({ length: totalParts }).map((_, i) => (
        <rect
          key={i}
          x={i * partWidth}
          y={0}
          width={partWidth}
          height={height}
          fill={i < shadedParts ? '#0EA5E9' : 'white'}
          stroke="#333"
          strokeWidth="1"
        />
      ))}
    </svg>
  );
};

const FractionCard = ({ problem }: Props) => (
  <div className="flex-1 border border-gray-200 rounded bg-white p-1.5 flex flex-col items-center gap-1" style={{ minWidth: 0 }}>
    {/* Shape visual */}
    <div className="flex items-center justify-center" style={{ flexShrink: 0 }}>
      {problem.shape === 'circle' ? (
        <FractionCircle totalParts={problem.totalParts} shadedParts={problem.shadedParts} />
      ) : (
        <FractionRectangle totalParts={problem.totalParts} shadedParts={problem.shadedParts} />
      )}
    </div>

    {/* Question or answer line */}
    {problem.question ? (
      <p className="text-[8pt] font-semibold text-center" style={{ color: '#333' }}>{problem.question}</p>
    ) : (
      <div className="flex items-center gap-0.5">
        <span className="text-[8pt]" style={{ color: '#555' }}>Fraction =</span>
        <div className="flex flex-col items-center">
          <div className="border-b border-gray-800 w-6 h-3" />
          <div className="w-6 h-3" />
        </div>
      </div>
    )}
  </div>
);

export default FractionCard;
