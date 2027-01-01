import LiquidShell from "../_components/LiquidShell";
import Chrome from "./Chrome";
import Features from "../preview/Features";
import { essays, experiments, featured, Rows, WritingList } from "../_components/projects";

export const metadata = { title: "Liquid Chrome", robots: { index: false } };

function StudyGraphic() {
  const study = featured.find(p => p.slug === "studytok")!;
  const counts = study.story.sections.flatMap(s => s.blocks).find(b => b.values)?.values;
  const entries = Object.entries(counts ?? {});
  const total = entries.reduce((sum, [, count]) => sum + Number(count), 0);
  return (
    <figure className="distribution">
      <figcaption className="label">Reference labels / n = {total}</figcaption>
      {entries.map(([label, count]) => (
        <div key={label}>
          {label}<span>{count}</span>
          <i style={{ width: `${Number(count) / total * 100}%` }} />
        </div>
      ))}
    </figure>
  );
}

export default function LiquidChrome() {
  return (
    <LiquidShell>
      <section className="liquidHero">
        <div>
          <p className="label">Product designer &nbsp; / &nbsp; UC Berkeley</p>
          <h1>Curiosity,<br /><em>by design.</em></h1>
          <p>I’m Aisha. I came to product design through literature and media studies. Now I design tools that help people make sense of complex information.</p>
        </div>
        <figure><Chrome /></figure>
      </section>
      <div className="statusLine">
        <a href="#work">Selected work ↓</a>
        <span className="label">Open to Summer 2027 internships</span>
      </div>
      <section id="work">
        <h2>Selected work <sup>01—05</sup></h2>
        <Features studyGraphic={<StudyGraphic />} />
      </section>
      <section>
        <h2>Experiments <sup>06—09</sup></h2>
        <Rows items={experiments} />
      </section>
      <section id="writing">
        <p className="label">Writing</p>
        <h2>Off the <em>screen.</em></h2>
        <WritingList items={essays} />
        <p className="writingMore"><a href="/writing">All writing, with the full essays ↗</a></p>
      </section>
    </LiquidShell>
  );
}
