interface WorksheetHeaderProps {
  title: string;
  grade: string;
  side: string;
  headerClass: string;
}

const gradients: Record<string, string> = {
  'header-a': 'linear-gradient(135deg, #6C3AED, #A855F7)',
  'header-b': 'linear-gradient(135deg, #059669, #14B8A6)',
};

const WorksheetHeader = ({ title, grade, side, headerClass }: WorksheetHeaderProps) => {
  return (
    <div
      className="rounded-lg px-4 py-2 flex items-center justify-between"
      style={{ background: gradients[headerClass] || gradients['header-a'] }}
    >
      <div className="flex items-center gap-3">
        <h1 className="text-[14pt] font-extrabold text-white tracking-tight">{title}</h1>
        <span className="bg-white/25 text-white text-[9pt] font-bold px-2 py-0.5 rounded-md">{grade}</span>
      </div>
      <div className="flex items-center gap-4">
        <span className="text-white/80 text-[9pt] font-semibold">{side}</span>
        <div className="flex items-center gap-2">
          <span className="text-white/70 text-[8pt]">Date:</span>
          <span className="border-b border-white/40 inline-block w-[60px]">&nbsp;</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-white/70 text-[8pt]">Time:</span>
          <span className="border-b border-white/40 inline-block w-[40px]">&nbsp;</span>
        </div>
      </div>
    </div>
  );
};

export default WorksheetHeader;
