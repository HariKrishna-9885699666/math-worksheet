const NameRow = () => (
  <div className="flex items-center gap-4 py-1.5 px-1 text-[9pt]" style={{ color: '#555' }}>
    <div className="flex items-center gap-1">
      <span className="font-semibold">Name:</span>
      <span className="border-b border-gray-300 inline-block w-[120px]">&nbsp;</span>
    </div>
    <div className="flex items-center gap-1">
      <span className="font-semibold">Class:</span>
      <span className="border-b border-gray-300 inline-block w-[60px]">&nbsp;</span>
    </div>
    <div className="flex items-center gap-1 ml-auto">
      <span className="font-semibold">Score:</span>
      <span className="border-b border-gray-300 inline-block w-[40px]">&nbsp;</span>
    </div>
  </div>
);

export default NameRow;
