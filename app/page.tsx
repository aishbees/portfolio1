import Link from "next/link";
import { Cards, essays, featured } from "./_components/projects";

function Flower() {
  return (
    <svg className="flower" viewBox="0 0 120 120" aria-hidden>
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
      >
        {Array.from({ length: 9 }, (_, i) => (
          <path
            key={i}
            transform={`rotate(${i * 40} 60 60)`}
            d={`M58 54 C ${25 + i} ${4 + i}, 84 ${-14 + i}, 64 54`}
          />
        ))}
        <circle cx="60" cy="60" r="10" fill="var(--paper)" />
        <path d="M55 61q5 7 10-1M56 56v1m7-1v1" strokeWidth="2" />
      </g>
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <section className="hero grid md:grid-cols-[1.45fr_1fr] gap-10 items-center">
        <h1>
          Curiosity,
          <br />
          <em>by design.</em>
          <Flower />
        </h1>
        <div className="intro">
          <p className="label flex items-center gap-3">
            <i /> Berkeley, CA · UC Berkeley MIMS
          </p>
          <p className="my-5">
            <strong>Hi, I’m Aisha Kazi.</strong> I’m a product designer and
            researcher at UC Berkeley. I turn complex systems into thoughtful,
            intuitive experiences.
          </p>
          <p className="text-base">
            Seeking a product design internship for Summer 2027.
          </p>
          <div className="flex flex-wrap gap-6 items-center mt-7 text-base">
            <a className="pill solid" href="#work">
              View work ↓
            </a>
            <Link className="underline underline-offset-4" href="/about">
              More about me ↗
            </Link>
          </div>
        </div>
      </section>
      <section id="work">
        <div className="sectionHead">
          <h2>Selected work</h2>
          <span className="label">01 — 04</span>
        </div>
        <Cards items={featured} />
      </section>
      <section className="sectionHead mt-24">
        <div>
          <h2>Beyond the screen</h2>
          <p className="mt-3">
            Product strategy, data experiments, editorial design and essays.
          </p>
        </div>
        <Link className="pill" href="/playground">
          Explore Playground ↗
        </Link>
      </section>
      <div className="writingList" id="writing">
        <p className="label">Writing</p>
        {essays.map((essay) => (
          <Link key={essay.slug} href={"/" + essay.slug}>
            <span>
              <span className="label">{essay.category}</span>
              {essay.story.title}
            </span>
            <span aria-hidden>↗</span>
          </Link>
        ))}
      </div>
    </>
  );
}
