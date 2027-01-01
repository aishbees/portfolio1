import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, featured, essays, writingDetails, type Block } from "../_components/projects";
import LiquidShell from "../_components/LiquidShell";
import EssayReader from "../_components/EssayReader";
import { Illustration } from "../preview/Features";
import "./story.css";
import "../writing/writing.css";
import Garden from "./Garden";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () =>
  projects.map(({ slug }) => ({ slug }));
async function getProject({ params }: Props) {
  const { slug } = await params;
  return projects.find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const { story } = await getProject(props);
  return { title: story.title, description: story.intro };
}

function Content({ block: b }: { block: Block }) {
  if (b.text) return <p>{b.text}</p>;
  if (b.quote) return <blockquote>{b.quote}</blockquote>;
  if (b.image)
    return (
      <figure>
        <a href={"/" + b.image} target="_blank" rel="noopener">
          <img loading="lazy" src={"/" + b.image} alt={b.caption} />
        </a>
        <figcaption>{b.caption} ↗</figcaption>
      </figure>
    );
  if (b.steps)
    return (
      <dl>
        {Object.entries(b.steps).map(([key, text]) => (
          <div className="row py-4" key={key}>
            <dt className="font-bold">{key}</dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>
    );
  if (b.metrics)
    return (
      <div className="metrics">
        {Object.entries(b.metrics).map(([key, value]) => (
          <div key={key}>
            <strong>{value}</strong>
            {key}
          </div>
        ))}
      </div>
    );
  if (b.values) {
    const max = Math.max(...Object.values(b.values).map(Number));
    return Object.entries(b.values).map(([key, value]) => (
      <div className="my-5" key={key}>
        <div className="flex justify-between gap-4">
          {key}
          <b>{value}</b>
        </div>
        <div className="bg-[var(--rule)] mt-1">
          <div
            className="h-2 bg-[var(--accent)]"
            style={{ width: `${(Number(value) / max) * 100}%` }}
          />
        </div>
      </div>
    ));
  }
}

export default async function Project(props: Props) {
  const project = await getProject(props);
  const { slug, story, category } = project;
  const work = featured.includes(project);
  const essay = essays.includes(project);
  const writing = essay ? writingDetails[slug] : undefined;
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  return (
    <LiquidShell section={essay ? "writing" : "work"}>
      <div className="caseIntro">
        <div>
          <Link className="label" href={essay ? "/writing" : work ? "/#work" : "/playground"}>
            ← {essay ? "Writing" : work ? "Work" : "All projects"} / {category}
          </Link>
          <h1>{story.title}<em>.</em></h1>
          <p>{story.intro}</p>
        </div>
        {work && <Illustration {...project} />}
        {essay && writing && (
          <figure className="essayBook">
            <img src={`/${project.image}.webp`} alt={writing.coverAlt} />
            <figcaption>{writing.coverAlt}</figcaption>
          </figure>
        )}
      </div>
      <dl className="caseFacts grid md:grid-cols-3 gap-6 border-y py-7 mb-14">
        {Object.entries(story.details).map(([key, value]) => (
          <div key={key}>
            <dt className="label mb-2">{key}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <div className="columnsLayout">
        <aside>
          <nav aria-label="Sections" className="grid gap-3">
            <p className="label mb-2">On this page</p>
            {story.sections.map(({ heading }, i) => (
              <a key={heading} href={`#section-${i + 1}`}>
                {heading}
              </a>
            ))}
          </nav>
        </aside>
        <article className="story" data-project={slug}>
          {essay && writing && (
            <EssayReader title={story.title} pdf={writing.pdf} />
          )}
          {story.sections.map(({ heading, blocks }, i) => (
            <section className="mb-16" key={heading} id={`section-${i + 1}`}>
              <h2>{heading}</h2>
              {blocks.map((block, j) => (
                essay && block.image ? null : <Content key={j} block={block} />
              ))}
              {slug === "focus-garden" && i === 2 && <Garden />}
            </section>
          ))}
        </article>
      </div>
      <Link href={"/" + next.slug} className="sectionHead nextStory">
        <span className="label">{essays.includes(next) ? "Next essay" : "Next project"}</span>
        <h3>{next.story.title} ↗</h3>
      </Link>
    </LiquidShell>
  );
}
