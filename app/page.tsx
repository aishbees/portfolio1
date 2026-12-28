import Link from "next/link";
import Flower from "./_components/Flower";
import { Cards, essays, featured, WritingList } from "./_components/projects";

export default function Home() {
  return (
    <>
      <section className="hero grid md:grid-cols-[1.25fr_1fr] gap-10 items-center">
          <h1><span>Curiosity,<Flower /></span><em>by design.</em></h1>
          <div className="intro">
            <p>
              Hi, I’m Aisha! I came to product design through literature and media studies. Now, at UC Berkeley’s School of Information, I explore how people make sense of the world through technology.
            </p>
            <p className="label flex items-center gap-3 mt-6">
              <i /> Open to Summer 2027 product design internships
            </p>
            <div className="flex gap-6 mt-6 text-base underline underline-offset-4">
              <a href="#work">Selected work ↓</a>
              <Link href="/about">About me ↗</Link>
            </div>
          </div>
      </section>
      <section id="work">
        <div className="sectionHead">
          <h2>Selected work</h2>
          <a className="label" href="#projects">01 — 04 ↓</a>
        </div>
        <Cards items={featured} showcase />
        <div className="allProjects">
          <Link className="pill" href="/playground">
            View all projects ↗
          </Link>
        </div>
      </section>
      <section className="shelf mt-24" id="writing">
        <p className="label mb-3">Writing</p>
        <h2>Off the <em>screen.</em></h2>
        <p className="mt-3 mx-auto max-w-xl">A collection of thoughts on the things we consume, the communities we build, and the culture we create online.</p>
        <WritingList items={essays} />
      </section>
    </>
  );
}
