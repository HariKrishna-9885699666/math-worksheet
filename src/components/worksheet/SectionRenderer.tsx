import type { Section, VerticalSection, WordSection, FractionSection, PatternSection } from '@/data/worksheetData';
import VerticalProblemCard from './VerticalProblemCard';
import WordProblemCard from './WordProblemCard';
import FractionCard from './FractionCard';
import PatternCard from './PatternCard';

interface Props {
  section: Section;
}

const SectionRenderer = ({ section }: Props) => {
  return (
    <div className="flex-1 flex flex-col" style={{ minHeight: 0 }}>
      <div className="flex items-center gap-2" style={{ marginBottom: 2, flexShrink: 0 }}>
        <span
          className="text-white text-[8pt] font-bold px-2 py-0.5 rounded"
          style={{ backgroundColor: section.color }}
        >
          {section.label}
        </span>
      </div>

      <div className="flex-1 flex flex-col" style={{ minHeight: 0 }}>
        {section.type === 'vertical' ? (
          <VerticalGrid section={section as VerticalSection} />
        ) : section.type === 'word' ? (
          <WordGrid section={section as WordSection} />
        ) : section.type === 'fraction' ? (
          <FractionGrid section={section as FractionSection} />
        ) : (
          <PatternGrid section={section as PatternSection} />
        )}
      </div>
    </div>
  );
};

const VerticalGrid = ({ section }: { section: VerticalSection }) => {
  const { problems, perRow } = section;
  const rows: typeof problems[] = [];

  for (let i = 0; i < problems.length; i += perRow) {
    rows.push(problems.slice(i, i + perRow));
  }

  const maxDigits = Math.max(
    ...problems.map((p) => Math.max(String(p.top).length, String(p.bot).length))
  );

  return (
    <div className="flex-1 flex flex-col" style={{ gap: 3 }}>
      {rows.map((row, ri) => {
        const ghostCount = perRow - row.length;
        return (
          <div key={ri} className="flex flex-1" style={{ gap: 3 }}>
            {row.map((problem, pi) => (
              <VerticalProblemCard key={pi} problem={problem} digitCount={maxDigits} />
            ))}
            {Array.from({ length: ghostCount }).map((_, gi) => (
              <div key={`ghost-${gi}`} style={{ flex: '1 1 0%', visibility: 'hidden' }}>
                <VerticalProblemCard problem={row[0]} digitCount={maxDigits} />
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
};

const WordGrid = ({ section }: { section: WordSection }) => (
  <div className="flex flex-1" style={{ gap: 4 }}>
    {section.problems.map((problem, i) => (
      <WordProblemCard key={i} problem={problem} />
    ))}
  </div>
);

const FractionGrid = ({ section }: { section: FractionSection }) => {
  const { problems, perRow } = section;
  const rows: typeof problems[] = [];

  for (let i = 0; i < problems.length; i += perRow) {
    rows.push(problems.slice(i, i + perRow));
  }

  return (
    <div className="flex-1 flex flex-col" style={{ gap: 3 }}>
      {rows.map((row, ri) => {
        const ghostCount = perRow - row.length;
        return (
          <div key={ri} className="flex flex-1" style={{ gap: 3 }}>
            {row.map((problem, pi) => (
              <FractionCard key={pi} problem={problem} />
            ))}
            {Array.from({ length: ghostCount }).map((_, gi) => (
              <div key={`ghost-${gi}`} style={{ flex: '1 1 0%', visibility: 'hidden' }} />
            ))}
          </div>
        );
      })}
    </div>
  );
};

const PatternGrid = ({ section }: { section: PatternSection }) => (
  <div className="flex-1 flex flex-col" style={{ gap: 3 }}>
    {section.problems.map((problem, i) => (
      <PatternCard key={i} problem={problem} />
    ))}
  </div>
);



export default SectionRenderer;
