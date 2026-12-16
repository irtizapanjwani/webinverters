import type { Project } from "../portfolio/portfolioData";

/**
 * A project's card image: its real homepage cut at the bottom of the hero
 * section, as the site looks in a browser, with nothing drawn around it. It
 * fills the card and is anchored to the top (and to `cover.x` across), so
 * the card shows the hero and nothing from the section below it.
 */
export default function ProjectThumb({
  project,
  className = "",
}: {
  project: Project;
  className?: string;
}) {
  return (
    <div className={`relative size-full overflow-hidden bg-white ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={project.cover.src}
        alt={`${project.title} homepage`}
        loading="lazy"
        decoding="async"
        className="block size-full object-cover"
        style={{ objectPosition: `${project.cover.x ?? 50}% 0%` }}
      />
    </div>
  );
}
