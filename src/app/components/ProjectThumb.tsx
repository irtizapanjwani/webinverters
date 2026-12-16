import type { Project } from "../portfolio/portfolioData";

/**
 * A project's card image: the top of its real homepage screenshot, as the
 * site looks in a browser, with nothing drawn around it. The screenshot is
 * the whole page at 800px wide, so it fills the card's width and is pinned
 * to the top, which shows the hero section.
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
        src={project.screenshot.src}
        alt={`${project.title} homepage`}
        loading="lazy"
        decoding="async"
        className="block size-full object-cover object-top"
      />
    </div>
  );
}
