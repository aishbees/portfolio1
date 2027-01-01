import Image from "next/image";
import Link from "next/link";
import LiquidShell from "../_components/LiquidShell";
import EssayReader from "../_components/EssayReader";
import { essays, writingDetails } from "../_components/projects";
import "./writing.css";

export const metadata = {
  title: "Writing",
  description:
    "Essays by Aisha Kazi on media, fandom, aesthetics, and how people make meaning.",
};

export default function WritingPage() {
  return (
    <LiquidShell section="writing">
      <article className="writingPage">
        <header className="writingIntro">
          <p className="label">Writing &nbsp; / &nbsp; Essays and research</p>
          <h1>
            Reading closely,
            <br />
            <em>then designing.</em>
          </h1>
          <p>
            Before product design, I studied English literature and media studies.
            These essays look at how audiences decode films, how fandom remakes
            commercial culture, and how everyday aesthetics shape feeling and
            attention. Each piece is here in full.
          </p>
        </header>

        <nav className="writingIndex" aria-label="Essays">
          {essays.map((essay) => (
            <a key={essay.slug} href={`#${essay.slug}`}>
              {essay.story.title}
            </a>
          ))}
        </nav>

        {essays.map((essay) => {
          const details = writingDetails[essay.slug];
          return (
            <section className="writingPiece" id={essay.slug} key={essay.slug}>
              <div className="writingPieceHead">
                <Link href={`/${essay.slug}`} className={"writingCover " + essay.slug}>
                  <Image
                    src={`/${essay.image}.webp`}
                    alt={details.coverAlt}
                    width={180}
                    height={270}
                    loading="eager"
                  />
                </Link>
                <div>
                  <p className="label">{essay.category}</p>
                  <h2>
                    <Link href={`/${essay.slug}`}>{essay.story.title}</Link>
                  </h2>
                  <p>{essay.description}</p>
                  <dl>
                    <div>
                      <dt className="label">Course</dt>
                      <dd>{details.course}</dd>
                    </div>
                    <div>
                      <dt className="label">Date</dt>
                      <dd>{details.date}</dd>
                    </div>
                    <div>
                      <dt className="label">Length</dt>
                      <dd>{details.pages}</dd>
                    </div>
                  </dl>
                  <p className="writingLinks">
                    <Link href={`/${essay.slug}`}>Essay page ↗</Link>
                    <a href={details.pdf} target="_blank" rel="noopener">
                      PDF ↗
                    </a>
                  </p>
                </div>
              </div>
              <EssayReader title={essay.story.title} pdf={details.pdf} compact />
            </section>
          );
        })}
      </article>
    </LiquidShell>
  );
}
