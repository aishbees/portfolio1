import Link from "next/link";
import Image from "next/image";
import emergency from "../_content/emergency-mode.json";
import adsignify from "../_content/adsignify.json";
import plant from "../_content/grwth.json";
import cca from "../_content/cca-magazine.json";
import study from "../_content/studytok.json";
import focus from "../_content/focus-garden.json";
import arc from "../_content/arts-research-center.json";
import lu from "../_content/learning-unlimited.json";
import trends from "../_content/trend-cemetery.json";
import ngai from "../_content/ngai.json";
import psycho from "../_content/american-psycho.json";
import twilight from "../_content/twilight.json";

export type Block = {
  text?: string;
  quote?: string;
  image?: string;
  caption?: string;
  steps?: Record<string, string>;
  metrics?: Record<string, string>;
  values?: Record<string, string>;
};
type Story = {
  title: string;
  intro: string;
  details: Record<string, string>;
  sections: { heading: string; blocks: Block[] }[];
};
function project(
  slug: string,
  story: Story,
  category: string,
  image: string,
  description = story.intro,
  proof = "",
) {
  return { slug, story, category, image, description, proof };
}
export const featured = [
  project(
    "emergency-mode",
    emergency,
    "Product design · UX research",
    "images/emergency-mode/emergency-mode",
    "Helping students rethink their day when life interrupts their plans.",
    "4 interviews · 3 concepts tested",
  ),
  project(
    "adsignify",
    adsignify,
    "Product strategy · UX/UI design",
    "images/adsignify/user-profile",
    "Designing mobile tools for IT administrators to manage accounts and groups in Microsoft Active Directory at Signifium.",
    "Signifium LLC",
  ),
  project(
    "cca-magazine",
    cca,
    "Editorial design · Creative direction",
    "images/cca-magazine/cca-cover",
    "Three annual publications celebrating the people and stories behind California’s youth cricket community.",
    "3 editions · 1,000+ readers",
  ),
  project(
    "grwth",
    plant,
    "Physical computing · Interaction design",
    "images/grwth/grwth-interaction",
    "An interactive classroom plant exploring how technology can encourage reflection without a screen.",
    "Arduino · classroom object",
  ),
  project(
    "studytok",
    study,
    "Information retrieval · Machine learning",
    "images/studytok/studytok-interface",
    "Exploring the difference between studying and performing productivity through 307 TikTok posts.",
    "307 posts · 6 test queries",
  ),
];
export const experiments = [
  project(
    "focus-garden",
    focus,
    "Product design · Mobile",
    "images/focus-garden/focus",
    "Helping students return to studying after a missed session, without the pressure of a streak.",
  ),
  project(
    "arts-research-center",
    arc,
    "Information architecture · Accessibility",
    "images/arts-research-center/arc",
    "Making Berkeley’s arts research and public events easier to find.",
  ),
  project(
    "learning-unlimited",
    lu,
    "Product strategy · Operations",
    "images/learning-unlimited/lu",
  ),
  project(
    "trend-cemetery",
    trends,
    "Data visualization",
    "images/trend-cemetery/trend-graveyard",
  ),
];
export const essays = [
  project("ngai", ngai, "Aesthetics", "images/ngai/ngai",
    "What the cute, the interesting, and the zany can teach us about digital experiences."),
  project(
    "american-psycho",
    psycho,
    "Media studies",
    "images/american-psycho/american-psycho-cover",
    "How the internet turned a critique of consumer culture into an aspirational identity.",
  ),
  project("twilight", twilight, "Fandom", "images/twilight/twilight-cover",
    "How fandom transforms commercial entertainment into a shared cultural language."),
];
export const writingDetails: Record<string, {
  pdf: string;
  coverAlt: string;
  course: string;
  date: string;
  pages: string;
}> = {
  ngai: {
    pdf: "/writing/ngai.pdf",
    coverAlt: "Our Aesthetic Categories by Sianne Ngai",
    course: "English 100 · UC Berkeley",
    date: "November 14, 2025",
    pages: "17 pages",
  },
  "american-psycho": {
    pdf: "/writing/american-psycho.pdf",
    coverAlt: "American Psycho by Bret Easton Ellis",
    course: "Media 10 · UC Berkeley",
    date: "September 29, 2023",
    pages: "8 pages",
  },
  twilight: {
    pdf: "/writing/twilight.pdf",
    coverAlt: "Twilight by Stephenie Meyer",
    course: "Media 10 · UC Berkeley",
    date: "November 17, 2023",
    pages: "7 pages",
  },
};
export const projects = [...featured, ...experiments, ...essays];
type Project = (typeof projects)[number];

export function Artwork({ project: p }: { project: Project }) {
  const alternate = {
    "cca-magazine": "cca-spread",
    grwth: "grwth-sketches",
  }[p.slug];
  return (
    <div className={"art " + p.slug} style={{ viewTransitionName: `art-${p.slug}` }}>
      {p.slug === "emergency-mode" ? (
        <>
          <Image src="/images/emergency-mode/today.webp" alt="Original student schedule" width={606} height={1252} />
          <span aria-hidden="true">→</span>
          <Image src="/images/emergency-mode/plan.webp" alt="Revised study plan" width={606} height={1252} />
        </>
      ) : p.slug === "adsignify" ? (
        <>
          <Image src="/images/adsignify/groups.webp" alt="Group search" width={900} height={1837} sizes="(max-width: 768px) 26vw, 210px" />
          <Image src="/images/adsignify/user-profile.webp" alt="User profile" width={900} height={1837} sizes="(max-width: 768px) 26vw, 210px" />
          <Image src="/images/adsignify/account-settings.webp" alt="Account settings" width={900} height={1837} sizes="(max-width: 768px) 26vw, 210px" />
        </>
      ) : (
        <>
          {p.slug === "studytok" && <span className="query" aria-hidden="true">study timer</span>}
          <Image src={`/${p.image}.webp`} alt={p.story.title} fill sizes="(max-width:768px) 90vw, 720px" />
          {alternate && <Image className="alternate" src={`/images/${p.slug}/${alternate}.webp`} alt="" fill sizes="640px" />}
        </>
      )}
    </div>
  );
}

export function Cards({ items, showcase = false }: { items: Project[]; showcase?: boolean }) {
  return (
    <div id="projects" className={showcase ? "showcase" : "grid md:grid-cols-2 gap-x-8 gap-y-14"}>
      {items.map((p) => (
        <a className="card" key={p.slug} href={"/" + p.slug}>
          <Artwork project={p} />
          <div className="cardCopy mt-6">
            <p className="label">{p.category}{!showcase && p.proof && ` · ${p.proof}`}</p>
            <h3 className="flex justify-between my-2">
              {p.story.title}
              <span aria-hidden>↗</span>
            </h3>
            <p className="max-w-lg">{p.description}</p>
          </div>
        </a>
      ))}
    </div>
  );
}

export function Rows({ items }: { items: Project[] }) {
  return items.map((p) => (
    <Link
      key={p.slug}
      href={"/" + p.slug}
      className="row flex gap-5 md:gap-9 items-center py-6"
    >
      <span className={"thumb " + p.slug + (essays.includes(p) ? " book" : "")}>
        <Image
          src={`/${p.image}.webp`}
          alt=""
          width={essays.includes(p) ? 96 : 144}
          height={essays.includes(p) ? 144 : 108}
          className="thumbImg"
        />
      </span>
      <div>
        <p className="label mb-2">{p.category}</p>
        <h3>{p.story.title}</h3>
      </div>
      <span aria-hidden className="ml-auto text-2xl">
        ↗
      </span>
    </Link>
  ));
}

export function WritingList({ items }: { items: Project[] }) {
  return (
    <div className="writingList">
      {items.map((essay) => (
        <Link key={essay.slug} href={"/" + essay.slug}>
          <span className={"writingCover " + essay.slug}>
            <Image
              src={`/${essay.image}.webp`}
              alt=""
              width={88}
              height={132}
            />
          </span>
          <span>
            <span className="label">{essay.category}</span>
            {essay.story.title}
            <span className="writingDek">{essay.description}</span>
          </span>
          <span aria-hidden>↗</span>
        </Link>
      ))}
    </div>
  );
}
