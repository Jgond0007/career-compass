import CompassMark from './CompassMark';

export default function Footer() {
  return (
    <footer className="border-t border-line mt-24">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-slate">
          <CompassMark size={16} className="text-slate" />
          <span className="text-sm">Career Compass — find direction, build the resume to match.</span>
        </div>
        <p className="text-xs text-slate">Built as a personal portfolio project.</p>
      </div>
    </footer>
  );
}