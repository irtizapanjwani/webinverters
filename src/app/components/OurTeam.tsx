"use client";

import {
  motion,
  useMotionTemplate,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Button from "./Button";

type Member = {
  name: string;
  role: string;
  /** Path under /public, e.g. "/team/jane.webp". Until one is set the card
   *  shows a neutral silhouette, so no stranger's face stands in for staff. */
  photo?: string;
  /** CSS object-position for the square crop, so the face sits in frame on
   *  photos that are taller or wider than the card. */
  focus?: string;
  /** Scale-up for photos taken from further back, so the face fills the
   *  card like the close-ups beside it. Grows from the focus point. */
  zoom?: number;
};

const unsplash = (id: string) =>
  `https://images.unsplash.com/photo-${id}?w=600&h=600&fit=crop&crop=faces&q=80`;

/** A Pexels photo by its id. Pexels' licence allows free commercial use with
 *  no attribution required (pexels.com/license). next/image resizes it and
 *  serves WebP/AVIF, so only the width the card needs is ever sent. */
const pexels = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=800`;

/** ⚠ DEMO DATA — NOT REAL STAFF. Invented names on free stock portraits,
 *  here only to preview the layout. Replace every entry with a real team
 *  member (photo in /public/team/) before this page goes live: a visitor will
 *  read these as the people they would be working with.
 *
 *  The portraits are picked to match Natalie Rivera's: real,
 *  everyday people, straight-on team-photo headshots in natural light,
 *  not glossy studio or corporate shots. Source page for each:
 *    Ethan Brooks    https://www.pexels.com/photo/6942776/
 *    Sofia Martinez  https://www.pexels.com/photo/4584056/
 *    Megan Walsh     Unsplash image photo-1589729132389-8f0e0b55b91e (Unsplash licence; the photo Emily had on the live site, chosen by Irtiza)
 *    Grace Kim       https://www.pexels.com/photo/6311048/ with its tiled wall swapped for plain light grey (Canva background remover), saved as /public/team/grace-kim.webp
 *    Richard Hayes   https://www.pexels.com/photo/28494850/
 *    Emily Carter    Unsplash image photo-1758600434473-b8694347de49 (same woman as Pexels 36763539, face-cropped square so she fills the card)
 *    Jordan Ellis    https://www.pexels.com/photo/19140089/
 *    Natalie Rivera  Unsplash image photo-1609436132311-e4b0c9370469 (Unsplash licence, kept as before)
 *    Chris Walker    https://www.pexels.com/photo/7477748/
 *    Ryan Cooper     https://www.pexels.com/photo/8727491/
 *    Nick Alvarez    https://www.pexels.com/photo/5931195/
 *    Raj Patel       https://www.pexels.com/photo/31964260/
 *
 *  Keep at least seven or so: the row has to be wider than the screen for the
 *  sideways travel to have anywhere to go. */
const TEAM: Member[] = [
  { name: "Ethan Brooks", role: "Creative Director", photo: pexels(6942776), focus: "50% 35%" },
  { name: "Sofia Martinez", role: "Project Lead", photo: pexels(4584056), focus: "50% 20%" },
  { name: "Megan Walsh", role: "Lead Developer", photo: unsplash("1589729132389-8f0e0b55b91e") },
  { name: "Grace Kim", role: "UX/UI Designer", photo: "/team/grace-kim.webp" },
  { name: "Richard Hayes", role: "Operations Director", photo: pexels(28494850), focus: "52% 20%" },
  { name: "Emily Carter", role: "Brand Strategist", photo: unsplash("1758600434473-b8694347de49") },
  { name: "Jordan Ellis", role: "Full-Stack Developer", photo: pexels(19140089), focus: "48% 22%", zoom: 1.1 },
  { name: "Natalie Rivera", role: "Motion Designer", photo: unsplash("1609436132311-e4b0c9370469") },
  { name: "Chris Walker", role: "Account Director", photo: pexels(7477748), focus: "50% 35%" },
  { name: "Ryan Cooper", role: "SEO Specialist", photo: pexels(8727491), focus: "45% 20%", zoom: 1.7 },
  { name: "Nick Alvarez", role: "Digital Marketing Specialist", photo: pexels(5931195), focus: "50% 32%" },
  { name: "Raj Patel", role: "Technical Lead", photo: pexels(31964260), focus: "50% 30%", zoom: 1.2 },
];

/** Card backgrounds, cycled. All drawn from the site palette — Signal Blue,
 *  teal accent, and the spotlight navy — so the row reads as one set. */
const SHADES = [
  "linear-gradient(160deg,#1b5af0,#0B1330)",
  "linear-gradient(160deg,#0e7490,#0B1330)",
  "linear-gradient(160deg,#1d2a4d,#05070C)",
  "linear-gradient(160deg,#3a68ee,#05070C)",
];

/** Pinned track height. The animation plays over (track − one screen). */
const TRACK_VH = 280;

/** How far the card row rises (in vh) as the heading leaves the stage. */
const ROW_LIFT_VH = 12;

/** The space left between the cards and the Join banner once the stage lets
 *  go, on desktop. */
const BANNER_GAP_PX = 96;

function Silhouette() {
  return (
    <svg
      viewBox="0 0 120 120"
      aria-hidden="true"
      className="absolute bottom-0 left-1/2 w-[78%] -translate-x-1/2 text-white/[0.13]"
      fill="currentColor"
    >
      <circle cx="60" cy="44" r="24" />
      <path d="M12 120c0-28 21.5-46 48-46s48 18 48 46Z" />
    </svg>
  );
}

function TeamCard({ member, index }: { member: Member; index: number }) {
  return (
    <article
      className="relative aspect-square w-[clamp(170px,12.5vw,215px)] shrink-0 snap-start overflow-hidden rounded-[14px] border border-white/15"
      style={{ background: SHADES[index % SHADES.length] }}
    >
      {member.photo ? (
        <Image
          src={member.photo}
          alt={member.name}
          fill
          sizes="215px"
          className="object-cover"
          style={{
            objectPosition: member.focus,
            transform: member.zoom ? `scale(${member.zoom})` : undefined,
            transformOrigin: member.focus,
          }}
        />
      ) : (
        <Silhouette />
      )}
      {/* Legibility scrim under the name */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/75 to-transparent"
      />
      <div className="absolute inset-x-0 bottom-0 p-3.5">
        <h3 className="font-display text-[15px] leading-tight font-bold text-white">
          {member.name}
        </h3>
        <p className="mt-1 text-[12px] text-white/75">{member.role}</p>
      </div>
    </article>
  );
}

/** Heading copy is a draft that makes no claims about the team's background —
 *  replace it once the real line-up is in. */
function TeamHeading() {
  return (
    <>
      <span className="mb-4 block text-xs font-bold tracking-[0.18em] text-accent-2 uppercase">
        Our Team
      </span>
      <h2 className="mb-5 font-display text-[clamp(24px,4vw,46px)] leading-[1.1] font-extrabold tracking-[-0.02em] text-ink">
        Strategy and creative talent
        <br />
        behind <span className="text-accent">every launch</span>
      </h2>
      <p className="mx-auto max-w-[560px] text-[16px] leading-[1.7] text-ink-dim">
        Strategists, designers, and engineers working as one team — from the
        first conversation to the final detail before launch.
      </p>
    </>
  );
}

/**
 * Closing call to join the team, on the site's spotlight surface: the navy →
 * near-black base of the contact and "Have a Project in Mind?" panels, with a
 * Signal Blue glow at each end where the reference has its warm light.
 *
 * The avatars are the first three team members with photos, so they update
 * with the team list. There is no careers page yet, so the button goes to
 * Contact — point it at /careers once one exists.
 */
function JoinTeamBanner() {
  const faces = TEAM.filter((m) => m.photo).slice(0, 3);

  return (
    <div
      data-surface="dark"
      className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[radial-gradient(38%_150%_at_6%_50%,rgba(27,90,240,0.5),transparent_70%),radial-gradient(34%_150%_at_96%_30%,rgba(27,90,240,0.42),transparent_70%),linear-gradient(135deg,#0B1330,#05070C)] px-6 py-8 sm:px-10 lg:py-9"
    >
      <div className="flex flex-col items-start gap-7 lg:flex-row lg:items-center lg:gap-10">
        {faces.length > 0 && (
          <div className="flex shrink-0">
            {faces.map((m, i) => (
              <div
                key={m.name}
                className={`relative size-[76px] overflow-hidden rounded-full ring-2 ring-[#0B1330] ${
                  i > 0 ? "-ml-4" : ""
                }`}
              >
                <Image src={m.photo!} alt={m.name} fill sizes="76px" className="object-cover" />
              </div>
            ))}
          </div>
        )}

        <h3 className="shrink-0 font-display text-[clamp(20px,2.2vw,28px)] leading-[1.15] font-extrabold tracking-[-0.02em] text-white">
          Become a part
          <br />
          <span className="text-[#7aa7ff]">of Web Inventers</span>
        </h3>

        <p className="max-w-[520px] text-[15px] leading-[1.65] text-white/70 lg:flex-1">
          We&apos;re always looking for people who care about the craft. If
          you&apos;d like to build your career with us, get in touch.
        </p>

        <Button href="/contact" variant="ghost" surface="dark" size="sm" className="shrink-0 lg:ml-auto">
          Join the Team
        </Button>
      </div>
    </div>
  );
}

export default function OurTeam() {
  const trackRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });
  const smoothed = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 24,
    mass: 0.5,
  });

  // Heading: rises out of the top of the stage and fades as scrolling begins.
  const headY = useTransform(smoothed, [0.04, 0.4], [0, -160]);
  const headOpacity = useTransform(smoothed, [0.04, 0.34], [1, 0]);

  // Cards lift into the space the heading vacates.
  const rowLift = useTransform(smoothed, [0.04, 0.4], [0, -ROW_LIFT_VH]);
  const rowY = useMotionTemplate`${rowLift}vh`;

  // The row reads left to right: it opens with the first card at the left
  // edge, then slides left so the view travels along it to the last card.
  // Its overflow is (100vw − its own width, a negative amount) — `100%` in
  // translateX is the row's own width — so the end position needs no measuring
  // and holds for any number of cards.
  const travelled = useTransform(smoothed, [0.06, 1], [0, 1]);
  const rowX = useMotionTemplate`calc(${travelled} * (100vw - 100%))`;

  // The stage centres its content in the screen, so when it lets go the
  // bottom of the screen is still empty under the cards — how much depends on
  // the screen's height and the cards' size. Measure it and pull the banner up
  // into it, leaving BANNER_GAP_PX. Only while the pinned stage is showing
  // (desktop, motion on); otherwise the static row has no such space.
  const stageRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const [bannerPull, setBannerPull] = useState(0);

  useEffect(() => {
    const stage = stageRef.current;
    const row = rowRef.current;
    if (!stage || !row) return;
    const pinned = window.matchMedia(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)"
    );
    const measure = () => {
      if (!pinned.matches) {
        setBannerPull(0);
        return;
      }
      // Layout position (transforms ignored), then the lift the row ends on.
      const rowBottom = row.offsetTop + row.offsetHeight;
      const lift = (stage.clientHeight * ROW_LIFT_VH) / 100;
      const empty = stage.clientHeight - rowBottom + lift;
      setBannerPull(Math.max(0, Math.round(empty - BANNER_GAP_PX)));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    observer.observe(row);
    pinned.addEventListener("change", measure);
    return () => {
      observer.disconnect();
      pinned.removeEventListener("change", measure);
    };
  }, []);

  return (
    /* A small lead-in only: the stage centres its content in the screen,
       which already puts some air above the heading. */
    <section className="bg-bg lg:pt-8">
      {/* Desktop: pinned stage. Hidden under reduced motion. */}
      <div
        ref={trackRef}
        className="relative hidden lg:block motion-reduce:lg:hidden"
        style={{ height: `${TRACK_VH}vh` }}
      >
        <div ref={stageRef} className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
          <motion.div
            className="mx-auto mb-16 w-full max-w-[860px] px-8 text-center"
            style={{ y: headY, opacity: headOpacity }}
          >
            <TeamHeading />
          </motion.div>

          <motion.div
            ref={rowRef}
            className="flex w-max gap-6 px-8"
            style={{ x: rowX, y: rowY }}
          >
            {TEAM.map((member, i) => (
              <TeamCard key={`member-${i}`} member={member} index={i} />
            ))}
          </motion.div>
        </div>
      </div>

      {/* Phones, tablets, and reduced motion: heading in place, and a row
          the visitor swipes sideways instead of scroll-driven travel. */}
      <div className="pt-20 pb-12 lg:hidden motion-reduce:lg:block motion-reduce:lg:pt-28 motion-reduce:lg:pb-14">
        <div className="mx-auto max-w-[860px] px-5 text-center sm:px-8">
          <TeamHeading />
        </div>
        <div className="mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:px-8">
          {TEAM.map((member, i) => (
            <TeamCard key={`member-${i}`} member={member} index={i} />
          ))}
        </div>
      </div>

      <div
        className="relative mx-auto w-full max-w-[1400px] px-5 pb-6 sm:px-8 lg:pb-10"
        style={bannerPull ? { marginTop: -bannerPull } : undefined}
      >
        <JoinTeamBanner />
      </div>
    </section>
  );
}
