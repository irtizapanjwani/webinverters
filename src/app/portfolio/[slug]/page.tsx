import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "../../components/Nav";
import Footer from "../../components/Footer";
import PageHero from "../../components/PageHero";
import ProjectThumb from "../../components/ProjectThumb";
import ContactSection from "../../components/ContactSection";
import Locations from "../../components/Locations";
import { PROJECTS, getProject } from "../portfolioData";

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/portfolio/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.title} — Case Study | Web Inventers`,
    description: project.summary,
  };
}

const PROCESS = [
  { title: "Discovery", body: "Goals, users and requirements agreed before any design starts." },
  { title: "UX & UI design", body: "Wireframes, then polished screens reviewed with the client." },
  { title: "Development", body: "Built in small, testable pieces with regular progress updates." },
  { title: "QA & testing", body: "Checked on real devices and browsers before anything goes live." },
  { title: "Launch", body: "Deployed on the client's own accounts, with zero-downtime handover." },
  { title: "Support", body: "Fixes, improvements and new features after launch." },
];

export default async function CaseStudyPage({ params }: PageProps<"/portfolio/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = PROJECTS.findIndex((p) => p.slug === project.slug);
  const next = PROJECTS[(index + 1) % PROJECTS.length];

  const meta = [
    { label: "Industry", value: project.client.industry },
    { label: "Stack", value: project.builtWith },
    { label: "Services", value: project.services.join(", ") },
  ];

  return (
    <div className="relative w-full bg-bg">
      <div className="absolute inset-x-0 top-0 z-0 h-[340px] bg-ink lg:h-[400px]" />
      <Nav />

      <main id="top" className="relative z-10">
        <PageHero
          eyebrow={project.tag}
          title={project.title}
          description={project.tagline}
        />

        <div className="mx-auto w-full max-w-[1400px] px-5 py-14 sm:px-8 lg:py-20">
          <Link
            href="/portfolio/"
            className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-ink-dim transition-colors hover:text-accent"
          >
            <span aria-hidden="true">←</span> All projects
          </Link>

          {/* Hero visual: the live homepage, scrolling from top to bottom on
              its own (pauses on hover; still for reduced motion). Taller
              pages scroll for longer so the speed stays the same. */}
          <div className="case-scroll-window mx-auto aspect-[16/10] w-full max-w-[1100px] overflow-hidden rounded-[24px] border border-border bg-white shadow-[0_40px_80px_-40px_rgba(11,17,32,0.45)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={project.screenshot.src}
              width={project.screenshot.w}
              height={project.screenshot.h}
              alt={`${project.title} homepage, full page`}
              decoding="async"
              className="case-scroll block size-full object-cover"
              style={{ "--scroll-dur": `${Math.round((project.screenshot.h / project.screenshot.w) * 5)}s` } as CSSProperties}
            />
          </div>

          {/* Overview + meta */}
          <section className="mt-14 grid gap-10 lg:mt-20 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
            <div>
              <p className="mb-3 text-[12px] font-bold tracking-[0.14em] text-accent uppercase">
                The client
              </p>
              <h2 className="mb-5 max-w-[640px] font-display text-[clamp(19px,1.9vw,24px)] leading-[1.35] font-bold tracking-[-0.01em]">
                {project.summary}
              </h2>
              <p className="max-w-[620px] text-[16px] leading-[1.7] text-ink-dim">{project.client.about}</p>
            </div>

            <dl className="grid h-fit gap-px overflow-hidden rounded-[20px] border border-border bg-border">
              {meta.map((m) => (
                <div key={m.label} className="bg-bg px-6 py-5">
                  <dt className="mb-1 text-[12px] font-bold tracking-[0.12em] text-ink-faint uppercase">{m.label}</dt>
                  <dd className="text-[15px] font-semibold text-ink">{m.value}</dd>
                </div>
              ))}
              {project.client.url && (
                <div className="bg-bg px-6 py-5">
                  <a
                    href={project.client.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[15px] font-bold text-accent hover:underline"
                  >
                    Visit live website <span aria-hidden="true">↗</span>
                  </a>
                </div>
              )}
            </dl>
          </section>

          {/* Challenges */}
          <section className="mt-20 lg:mt-28">
            <p className="mb-3 text-[12px] font-bold tracking-[0.14em] text-accent uppercase">The challenge</p>
            <h2 className="mb-10 max-w-[720px] font-display text-[clamp(22px,2.8vw,34px)] leading-[1.15] font-extrabold tracking-[-0.02em]">
              Where this build got interesting
            </h2>
            <div className="grid gap-5 md:grid-cols-3">
              {project.challenges.map((c, i) => (
                <article key={c.title} className="rounded-[20px] border border-border bg-bg-alt p-7">
                  <span className="mb-5 block font-mono text-[13px] font-medium text-accent">0{i + 1}</span>
                  <h3 className="mb-3 font-display text-[18px] leading-[1.25] font-bold">{c.title}</h3>
                  <p className="text-[15px] leading-[1.65] text-ink-dim">{c.body}</p>
                </article>
              ))}
            </div>
          </section>

          {/* Features — dark band */}
          <section
            data-surface="dark"
            className="relative mt-20 overflow-hidden rounded-[28px] bg-ink px-6 py-14 text-white sm:px-10 lg:mt-28 lg:px-14 lg:py-20"
          >
            <div
              aria-hidden="true"
              className="absolute -top-1/3 -right-1/4 size-[70%] rounded-full opacity-40 blur-[120px]"
              style={{ background: project.theme.glow }}
            />
            <div className="relative">
              <p className="mb-3 text-[12px] font-bold tracking-[0.14em] uppercase" style={{ color: project.theme.accent }}>
                What we built
              </p>
              <h2 className="mb-10 max-w-[720px] font-display text-[clamp(22px,2.8vw,34px)] leading-[1.15] font-extrabold tracking-[-0.02em]">
                The features that do the heavy lifting
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {project.features.map((f) => (
                  <div key={f.title} className="rounded-[18px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur">
                    <h3 className="mb-2 flex items-center gap-3 font-display text-[17px] font-bold">
                      <span className="size-2.5 rounded-full" style={{ background: project.theme.accent }} />
                      {f.title}
                    </h3>
                    <p className="text-[15px] leading-[1.6] text-white/70">{f.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Stack + delivered */}
          <section className={`mt-20 grid gap-10 lg:mt-28 lg:gap-16 ${project.stack.length ? "lg:grid-cols-2" : ""}`}>
            {project.stack.length > 0 && (
              <div>
                <p className="mb-3 text-[12px] font-bold tracking-[0.14em] text-accent uppercase">Tech stack</p>
                <h2 className="mb-7 font-display text-[clamp(20px,2.4vw,28px)] leading-[1.2] font-extrabold tracking-[-0.02em]">
                  The stack behind {project.title}
                </h2>
                <ul className="flex flex-wrap gap-2.5">
                  {project.stack.map((t) => (
                    <li key={t} className="rounded-full border border-border-strong bg-bg px-4 py-2 text-[14px] font-semibold">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div>
              <p className="mb-3 text-[12px] font-bold tracking-[0.14em] text-accent uppercase">
                What we delivered
              </p>
              <h2 className="mb-7 font-display text-[clamp(20px,2.4vw,28px)] leading-[1.2] font-extrabold tracking-[-0.02em]">
                Shipped and in the client&apos;s hands
              </h2>
              <ul className="grid gap-3">
                {project.delivered.map((d) => (
                  <li key={d} className="flex items-start gap-3 text-[15.5px] leading-[1.5]">
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-accent/10 text-[12px] font-bold text-accent">
                      ✓
                    </span>
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Process */}
          <section className="mt-20 lg:mt-28">
            <p className="mb-3 text-[12px] font-bold tracking-[0.14em] text-accent uppercase">Behind the build</p>
            <h2 className="mb-10 font-display text-[clamp(22px,2.8vw,34px)] leading-[1.15] font-extrabold tracking-[-0.02em]">
              How we work
            </h2>
            <ol className="grid gap-px overflow-hidden rounded-[20px] border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
              {PROCESS.map((s, i) => (
                <li key={s.title} className="bg-bg p-7">
                  <span className="mb-4 block font-mono text-[13px] text-ink-faint">Step {i + 1}</span>
                  <h3 className="mb-2 font-display text-[17px] font-bold">{s.title}</h3>
                  <p className="text-[14.5px] leading-[1.6] text-ink-dim">{s.body}</p>
                </li>
              ))}
            </ol>
          </section>

          {/* Next project */}
          <Link
            href={`/portfolio/${next.slug}/`}
            className="group mt-20 grid items-center gap-8 overflow-hidden rounded-[28px] border border-border bg-bg-alt p-6 transition-colors hover:border-accent/40 sm:p-8 lg:mt-28 lg:grid-cols-[1fr_1.2fr]"
          >
            <div>
              <p className="mb-3 text-[12px] font-bold tracking-[0.14em] text-ink-faint uppercase">Next project</p>
              <h2 className="mb-3 font-display text-[clamp(24px,3vw,38px)] leading-[1.1] font-extrabold tracking-[-0.02em]">
                {next.title}
              </h2>
              <p className="mb-6 max-w-[440px] text-[15px] leading-[1.6] text-ink-dim">{next.tagline}</p>
              <span className="inline-flex items-center gap-2 text-sm font-bold text-accent">
                View case study
                <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </span>
            </div>
            <div className="aspect-[4/3] overflow-hidden rounded-[18px]">
              <div className="size-full transition-transform duration-500 group-hover:scale-[1.03]">
                <ProjectThumb project={next} />
              </div>
            </div>
          </Link>
        </div>

        <ContactSection as="h2" className="pb-20 lg:pb-24" />
        <Locations />
      </main>
      <Footer />
    </div>
  );
}
