import type { Page } from '@/data/worksheetData';
import SectionRenderer from './SectionRenderer';

interface Props {
  page: Page;
  title: string;
  grade: string;
}

const WorksheetPage = ({ page }: Props) => (
  <div className="a4-page flex flex-col">
    {page.sections.map((section) => (
      <SectionRenderer key={section.id} section={section} />
    ))}
  </div>
);

export default WorksheetPage;
