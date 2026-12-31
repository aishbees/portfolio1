import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "./liquid.css";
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
    <div className="liquid">
      <nav aria-label="Portfolio">
        <a className="wordmark" href="#main">Aisha Kazi</a>
        <a href="#work">Work</a>
        <a href="#writing">Writing</a>
        <a href="/about">About</a>
        <a href="mailto:aishakazi2023@berkeley.edu">Contact ↗</a>
      </nav>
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
      </section>
      <div className="liquidEnd">
        <a href="mailto:aishakazi2023@berkeley.edu">Get in touch ↗</a>
        <a href="https://www.linkedin.com/in/aisha-i-kazi/">LinkedIn ↗</a>
        <a href="mailto:aishakazi2023@berkeley.edu?subject=Resume%20request">Request résumé ↗</a>
        <a href="#main">Back to top ↑</a>
      </div>
    </div>
  );
}
