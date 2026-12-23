import Link from "next/link";
import Image from "next/image";
import emergency from "../_content/emergency-mode.json";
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
) {
  return { slug, story, category, image, description };
}
export const featured = [
  project(
    "emergency-mode",
    emergency,
    "UX research · Product design",
    "images/emergency-mode/emergency-mode",
    "Helping students recover from a disrupted day with a smaller plan they can review and approve.",
  ),
  project(
    "grwth",
    plant,
    "Interaction design · Hardware",
    "images/grwth/grwth-interaction",
    "A classroom plant that responds to light, sound and touch without putting students on the spot.",
  ),
  project(
    "cca-magazine",
    cca,
    "Editorial design · California Cricket Academy",
    "images/cca-magazine/cca-cover",
    "An editorial system for three annual magazines, balancing youth voices, academy news and sponsor visibility.",
  ),
  project(
    "studytok",
    study,
    "Search experience · NLP",
    "images/studytok/studytok-interface",
    "Building a search tool to explore how students portray productivity across 307 TikTok posts.",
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
  project("ngai", ngai, "Aesthetics", "images/ngai/ngai"),
  project(
    "american-psycho",
    psycho,
    "Media studies",
    "images/american-psycho/american-psycho-cover",
  ),
  project("twilight", twilight, "Fandom", "images/twilight/twilight-cover"),
];
export const projects = [...featured, ...experiments, ...essays];
type Project = (typeof projects)[number];

export function Cards({ items }: { items: Project[] }) {
  return (
    <div className="grid md:grid-cols-2 gap-x-8 gap-y-14">
      {items.map((p) => (
        <Link className="card" key={p.slug} href={"/" + p.slug}>
          <div className={"art " + p.slug}>
            <Image
              src={`/${p.image}.webp`}
              alt=""
              fill
              sizes="(max-width:768px) 92vw, 560px"
            />
          </div>
          <p className="label mt-6">{p.category}</p>
          <h3 className="flex justify-between my-2">
            {p.story.title}
            <span aria-hidden>↗</span>
          </h3>
          <p className="max-w-lg">{p.description}</p>
        </Link>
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
    <div className="writingList" id="writing">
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
          </span>
          <span aria-hidden>↗</span>
        </Link>
      ))}
    </div>
  );
}
