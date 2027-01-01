import { Rows, essays, experiments, featured, WritingList } from "../_components/projects";
import LiquidShell from "../_components/LiquidShell";
export const metadata = { title: "All projects" };

export default function Playground() {
  return (
    <LiquidShell section="work">
      <div className="opening">
        <p className="label">Projects and writing</p>
        <h1>
          All <em>projects.</em>
        </h1>
        <p>
          Case studies, experiments and essays about how people learn, find
          information and make sense of culture.
        </p>
      </div>
      <section>
        <p className="label mb-7">01 / Selected work</p>
        <Rows items={featured} />
      </section>
      <section className="mt-20">
        <p className="label mb-7">02 / Experiments</p>
        <Rows items={experiments} />
      </section>
      <section id="writing">
        <p className="label">03 / Writing</p>
        <h2>Writing &amp; <em>research.</em></h2>
        <WritingList items={essays} />
        <p className="writingMore"><a href="/writing">All writing, with the full essays ↗</a></p>
      </section>
    </LiquidShell>
  );
}
