import { useState, useRef } from 'react';
import { generateWorksheet, type OperationType } from '@/data/worksheetData';
import WorksheetPage from '@/components/worksheet/WorksheetPage';
import DeveloperInfoModal from '@/components/DeveloperInfoModal';
import { Printer, ArrowLeft, Plus, Minus, X, Divide, Download, Code, PieChart, Repeat } from 'lucide-react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

const operations = [
  { id: 'addition' as OperationType, label: 'Addition', icon: Plus, color: '#6C3AED', gradient: 'linear-gradient(135deg, #6C3AED, #A855F7)' },
  { id: 'subtraction' as OperationType, label: 'Subtraction', icon: Minus, color: '#0EA5E9', gradient: 'linear-gradient(135deg, #0EA5E9, #38BDF8)' },
  { id: 'multiplication' as OperationType, label: 'Multiplication', icon: X, color: '#059669', gradient: 'linear-gradient(135deg, #059669, #34D399)' },
  { id: 'division' as OperationType, label: 'Division', icon: Divide, color: '#E11D6D', gradient: 'linear-gradient(135deg, #E11D6D, #F472B6)' },
  { id: 'fractions' as OperationType, label: 'Fractions', icon: PieChart, color: '#F59E0B', gradient: 'linear-gradient(135deg, #F59E0B, #FBBF24)' },
  { id: 'patterns' as OperationType, label: 'Patterns', icon: Repeat, color: '#8B5CF6', gradient: 'linear-gradient(135deg, #8B5CF6, #C084FC)' },
];

const Index = () => {
  const [selected, setSelected] = useState<OperationType | null>(null);
  const [devModalOpen, setDevModalOpen] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const pagesRef = useRef<HTMLDivElement>(null);

  const handleDownload = async () => {
    if (!pagesRef.current || !selected) return;
    setDownloading(true);
    try {
      const pages = pagesRef.current.querySelectorAll('.a4-page');
      const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

      for (let i = 0; i < pages.length; i++) {
        const canvas = await html2canvas(pages[i] as HTMLElement, {
          scale: 2,
          useCORS: true,
          backgroundColor: '#ffffff',
        });
        const imgData = canvas.toDataURL('image/png');
        if (i > 0) pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, 0, 210, 297);
      }

      pdf.save(`${selected}-worksheet.pdf`);
    } catch (err) {
      console.error('PDF generation failed:', err);
    } finally {
      setDownloading(false);
    }
  };

  const floatingButton = (
    <>
      <button
        onClick={() => setDevModalOpen(true)}
        className="no-print fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full shadow-xl flex items-center justify-center text-white hover:scale-110 transition-transform"
        style={{ background: 'linear-gradient(135deg, #6C3AED, #A855F7)' }}
        title="Developer Info"
      >
        <Code size={22} />
      </button>
      <DeveloperInfoModal open={devModalOpen} onClose={() => setDevModalOpen(false)} />
    </>
  );

  if (!selected) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6" style={{ background: 'linear-gradient(135deg, #f8f7ff 0%, #e8f4f8 50%, #fdf2f8 100%)' }}>
        <div className="max-w-3xl w-full">
          <div className="text-center mb-10">
            <h1 className="text-4xl font-extrabold mb-2" style={{ color: '#1e1b4b' }}>
              🧮 Math Worksheet Generator
            </h1>
            <p className="text-lg" style={{ color: '#64748b' }}>
              Choose a topic to generate a printable worksheet
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-5">
            {operations.map((op) => {
              const Icon = op.icon;
              return (
                <button
                  key={op.id}
                  onClick={() => setSelected(op.id)}
                  className="group relative flex flex-col items-center justify-center gap-3 rounded-2xl p-8 text-white font-bold text-xl shadow-lg transition-all duration-200 hover:scale-105 hover:shadow-2xl active:scale-100"
                  style={{ background: op.gradient }}
                >
                  <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">
                    <Icon size={32} strokeWidth={3} />
                  </div>
                  {op.label}
                </button>
              );
            })}
          </div>
        </div>
        {floatingButton}
      </div>
    );
  }

  const worksheet = generateWorksheet(selected);

  return (
    <div className="min-h-screen" style={{ background: '#f0f0f0' }}>
      <div className="no-print flex justify-center gap-3 py-4">
        <button
          onClick={() => setSelected(null)}
          className="flex items-center gap-2 px-5 py-2.5 rounded-lg font-bold shadow-lg hover:opacity-90 transition-opacity bg-white"
          style={{ color: '#333' }}
        >
          <ArrowLeft size={18} />
          Back
        </button>
        <button
          onClick={() => window.print()}
          className="flex items-center gap-2 px-6 py-2.5 rounded-lg font-bold text-white shadow-lg hover:opacity-90 transition-opacity"
          style={{ background: 'linear-gradient(135deg, #6C3AED, #A855F7)' }}
        >
          <Printer size={18} />
          Print
        </button>
        <button
          onClick={handleDownload}
          disabled={downloading}
          className="flex items-center gap-2 px-6 py-2.5 rounded-lg font-bold text-white shadow-lg hover:opacity-90 transition-opacity disabled:opacity-60"
          style={{ background: 'linear-gradient(135deg, #059669, #34D399)' }}
        >
          <Download size={18} />
          {downloading ? 'Generating...' : 'Download PDF'}
        </button>
      </div>

      <div ref={pagesRef}>
        {worksheet.pages.map((page, i) => (
          <WorksheetPage
            key={i}
            page={page}
            title={worksheet.title}
            grade={worksheet.grade}
          />
        ))}
      </div>

      {floatingButton}
    </div>
  );
};

export default Index;
