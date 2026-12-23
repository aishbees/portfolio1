import Image from "next/image";
import Link from "next/link";
export const metadata = { title: "About" };
const experience = [
  [
    "2026–present",
    "UC Berkeley",
    "Graduate teaching assistant · Text and Data Media History",
  ],
  [
    "2023–present",
    "Splash at Berkeley",
    "President · Educational outreach and cross-functional program planning",
  ],
  [
    "2025–2026",
    "Arts Research Center",
    "Research and Communication Intern · Web accessibility and content design",
  ],
  [
    "2024–2025",
    "Learning Unlimited",
    "Growth and Resource Coordinator · Research and access to enrichment programs",
  ],
  [
    "2024–2026",
    "California Cricket Academy",
    "Magazine Designer & Editor · Three annual editions",
  ],
];
export default function About() {
  return (
    <>
      <div className="opening">
        <p className="label">About · Berkeley, CA</p>
        <h1>
          Hi, I’m <em>Aisha.</em>
        </h1>
        <p>
          I’m a product designer and researcher interested in the small choices
          that shape how people learn, find information and get started again.
        </p>
      </div>
      <div className="columnsLayout">
        <aside>
          <Image
            className="portrait"
            src="/images/about/aisha.webp"
            alt="Aisha Kazi"
            width={996}
            height={1024}
            sizes="(max-width: 767px) 90vw, 280px"
            preload
            fetchPriority="high"
          />
          <p className="label">UC Berkeley · 2026–2028</p>
          <p className="my-4">Master of Information Management and Systems</p>
          <a
            className="pill"
            href="mailto:aishakazi2023@berkeley.edu?subject=Resume%20request"
          >
            Request résumé ↗
          </a>
        </aside>
        <article className="story">
          <h2>From literature to interfaces</h2>
          <p>
            I studied English Literature and Media Studies at UC Berkeley. I
            used to ask how two readers could see different things in the same
            text. Now I ask what two people expect when they tap the same
            button.
          </p>
          <p>
            That question connects my work in editorial design, accessibility
            and physical prototyping. At the I School, I’m exploring it through
            programming, machine learning, search and data visualization.
          </p>
          <p>
            I’m looking for a Summer 2027 product design internship. I’m also
            interested in product management, especially how teams decide which
            barriers to address first.{" "}
            <Link href="/learning-unlimited">
              My work on student registration ↗
            </Link>
          </p>
          <h2 className="mt-16">Along the way</h2>
          {experience.map(([date, name, role]) => (
            <div className="row py-5" key={name}>
              <span className="label">{date}</span>
              <h3>{name}</h3>
              <div>{role}</div>
            </div>
          ))}
        </article>
      </div>
    </>
  );
}
