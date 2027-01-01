import Image from "next/image";
import Link from "next/link";
import LiquidShell from "../_components/LiquidShell";
import "./about.css";
export const metadata = { title: "About" };
const artifacts = [
  ["cca-magazine", "cca-spread", "Cricket magazine spread"],
  ["grwth", "grwth-sketches", "GRWTH plant sketches"],
  ["studytok", "studytok-search", "StudyTok search results"],
  ["american-psycho", "american-psycho-cover", "American Psycho essay"],
];

export default function About() {
  return <LiquidShell section="about"><Biography /></LiquidShell>;
}

function Biography() {
  return (
    <article className="bio">
      <div className="profile">
        <div>
          <p className="label">About &nbsp; / &nbsp; Berkeley, CA</p>
          <h1>Hi, I’m <br /><em>Aisha.</em></h1>
          <p>A designer, researcher, and lifelong student of how people make meaning.</p>
        </div>
        <Image className="portrait" src="/images/about/aisha.webp" alt="Aisha Kazi"
          width={996} height={1024} sizes="(max-width:767px) 90vw, 460px" preload />
      </div>

      <section className="bioChapter">
        <h2>I started with stories.</h2>
        <div>
          <p>Before I designed interfaces, I studied English Literature and Media Studies at UC Berkeley. I spent a lot of time thinking about why two people could read the same book, watch the same film, or encounter the same piece of media and walk away with entirely different interpretations.</p>
          <blockquote>I still think about that. Except now, sometimes it’s a button.</blockquote>
          <p>I’m currently pursuing my Master of Information Management and Systems at UC Berkeley’s School of Information, where I’m bringing that background into product design, human-computer interaction, and technology.</p>
          <p>My work moves between qualitative research, visual design, programming, machine learning, and physical prototyping. I like being able to approach a problem from more than one direction.</p>
        </div>
      </section>

      <section className="bioChapter">
        <h2>Designing for IT teams.</h2>
        <div>
          <h3>Product Strategist &amp; UX/UI Designer</h3>
          <p className="label mt-3">Signifium LLC · January 2025 – May 2026</p>
          <p>I worked with the founder and technical team on Windows and Active Directory applications. I researched how people use these tools and translated what I learned into product ideas and interface designs.</p>
          <p>I also designed product graphics, marketing materials, and website visuals so the same features would feel familiar across the site and the apps.</p>
          <Link className="inline-block mt-5 underline underline-offset-4" href="/adsignify">Explore ADSignify ↗</Link>
        </div>
      </section>

      <section className="splash">
        <h2>I grew up with Splash.</h2>
        <ol className="journey">
          {["Student", "Volunteer", "Social Media Coordinator", "President"].map(role => (
            <li key={role}>{role}</li>
          ))}
        </ol>
        <div className="grid md:grid-cols-2 gap-6 md:gap-14">
          <div>
            <p>One of the programs I now lead is one I first attended as a high school student.</p>
            <p>Splash brings middle and high school students to university campuses to take classes taught by people who are genuinely excited about what they know. It’s part of a nationwide community of student-led programs at universities including MIT, Stanford, Yale, and Berkeley.</p>
            <p>I returned to Splash at Berkeley as a volunteer, became its Social Media Coordinator, and eventually stepped into the role of President.</p>
          </div>
          <div>
            <p>Today, I lead a cross-functional team responsible for registration, outreach, program planning, and operations. I use participation data and feedback to understand where students encounter barriers and how we can improve their experience.</p>
            <p>Having been on both sides of the program has shaped how I approach design. I know what it feels like to be the person discovering an opportunity for the first time, and I know how many decisions happen behind the scenes to make that opportunity possible.</p>
          </div>
        </div>
        <ul className="splashFigures">
          <li><strong>8+</strong> team members</li>
          <li><strong>400+</strong> students</li>
          <li><strong>70+</strong> instructors</li>
        </ul>
      </section>

      <section className="bioChapter">
        <h2>I like working across disciplines.</h2>
        <div>
          <p>Some days, I’m building a search engine to understand how productivity is represented on TikTok. Other days, I’m working with sensors and Arduino, designing a magazine, or writing about what <i>American Psycho</i> became on the internet.</p>
          <p>The connection between those things is people: what captures their attention, how they interpret information, and how the things we create shape their behavior.</p>
          <p>That’s also what draws me to product design. It gives me a reason to keep learning across disciplines and a way to turn that learning into something someone else can use.</p>
        </div>
        <div className="projectStrip">
          {artifacts.map(([slug, file, alt]) => (
            <Link href={`/${slug}`} key={slug}>
              <Image src={`/images/${slug}/${file}.webp`} alt={alt} fill sizes="(max-width:768px) 42vw, 300px" />
            </Link>
          ))}
        </div>
      </section>

      <section className="bioChapter currently">
        <h2>Currently</h2>
        <ul className="grid gap-3">
          <li>Pursuing my MIMS at UC Berkeley.</li>
          <li>Teaching as a graduate teaching assistant in Text and Data Media History.</li>
          <li>Leading Splash at Berkeley.</li>
          <li>Looking for a Summer 2027 product design internship.</li>
        </ul>
      </section>
    </article>
  );
}
