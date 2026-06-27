import { Link } from 'react-router-dom';
import CompassMark from '../components/CompassMark';

const paths = [
  { name: 'Software Engineering', skills: 'DSA, system design, version control' },
  { name: 'Data Science', skills: 'Statistics, Python, model evaluation' },
  { name: 'Product Management', skills: 'Prioritisation, user research, roadmaps' },
  { name: 'UX Design', skills: 'Wireframing, usability testing, prototyping' },
];

export default function Home() {
  return (
    <div>
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-24 grid md:grid-cols-[1.3fr_1fr] gap-12 items-end">
        <div>
          <p className="text-ember text-sm font-medium tracking-wide uppercase mb-4">
            For students figuring out what's next
          </p>
          <h1 className="font-display text-5xl md:text-6xl leading-[1.05] text-ink mb-6">
            Most career advice is generic.
            <br />
            Yours shouldn't be.
          </h1>
          <p className="text-slate text-lg max-w-xl mb-8 leading-relaxed">
            Career Compass maps your interests and skills to real career paths,
            then helps you build a resume that actually reflects the direction
            you're heading — not a template you forced your story into.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/quiz"
              className="px-6 py-3 rounded-card bg-navy text-paper font-medium hover:bg-navy-deep transition-colors"
            >
              Take the 3-minute quiz
            </Link>
            <Link
              to="/explore"
              className="px-6 py-3 rounded-card border border-line text-ink font-medium hover:border-slate transition-colors"
            >
              Browse career paths
            </Link>
          </div>
        </div>

        <div className="border border-line rounded-card bg-paper-raised p-6">
          <div className="flex items-center gap-2 text-slate text-xs uppercase tracking-wide mb-4">
            <CompassMark size={14} className="text-ember" />
            How it works
          </div>
          <ol className="space-y-4">
            {[
              ['Answer a short quiz', 'About your interests, strengths, and what kind of work energises you.'],
              ['Get matched career paths', 'With the real skills, roadmap, and salary context for each.'],
              ['Build your resume', 'Tailored to the path you choose, ready to export as a PDF.'],
            ].map(([title, desc], i) => (
              <li key={title} className="flex gap-4">
                <span className="font-display text-ember text-xl leading-none w-6">{i + 1}</span>
                <div>
                  <p className="text-ink font-medium text-sm">{title}</p>
                  <p className="text-slate text-sm mt-0.5">{desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div className="flex items-baseline justify-between mb-8">
          <h2 className="font-display text-2xl text-ink">A few of the paths inside</h2>
          <Link to="/explore" className="text-sm text-ember hover:text-ember-deep font-medium">
            See all paths →
          </Link>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {paths.map((p) => (
            <div
              key={p.name}
              className="border border-line rounded-card p-5 hover:border-slate transition-colors bg-paper-raised"
            >
              <p className="font-medium text-ink mb-2">{p.name}</p>
              <p className="text-sm text-slate leading-relaxed">{p.skills}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}