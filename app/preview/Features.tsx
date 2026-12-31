import Image from "next/image";
import { featured } from "../_components/projects";

export function Illustration({ slug, image }: { slug: string; image: string }) {
  if (slug === "emergency-mode") {
    return (
      <div className="schedule">
        <Image src="/images/emergency-mode/today-cutout.webp" width={606} height={1252} alt="Original student schedule" unoptimized />
        <svg viewBox="0 0 100 60" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round">
          <path d="M4 46Q45 2 93 32M74 9L94 32 65 39" />
        </svg>
        <Image src="/images/emergency-mode/plan-cutout.webp" width={606} height={1252} alt="Revised study plan" unoptimized />
      </div>
    );
  }
  if (slug === "adsignify") {
    return <div className="devices">
      {["groups", "user-profile", "account-settings"].map(name =>
        <Image key={name} src={`/images/adsignify/${name}.webp`} width={900} height={1837}
          sizes="(max-width: 760px) 28vw, 210px" alt={name.replace("-", " ")} />
      )}
    </div>;
  }
  const spread = slug === "cca-magazine";
  return <Image className="featurePrint" src={spread ? "/images/cca-magazine/cca-spread.webp" : `/${image}.webp`}
    width={1200} height={780} alt={spread ? "California Cricket Festival magazine spread" : ""}
    sizes="(max-width: 760px) 90vw, 740px" />;
}

export default function Features({ studyGraphic }: { studyGraphic?: React.ReactNode }) {
  return (
    <div id="projects" className="features">
      {featured.map((project, i) => (
        <a key={project.slug} href={`/${project.slug}`} data-project={project.slug}>
          <div>
            <p className="label">0{i+1} / {project.category}</p>
            <h3>{project.story.title} <span>↗</span></h3>
            <p>{project.description}</p>
            <small>{project.proof}</small>
          </div>
          {project.slug === "studytok" && studyGraphic ? studyGraphic : <Illustration {...project} />}
        </a>
      ))}
    </div>
  );
}
