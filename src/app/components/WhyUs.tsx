"use client";

import { useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const VIDEO_TESTIMONIALS = [
  {
    quote: "The entire team genuinely cares about their customer service.",
    body: "Web Inventers has delivered a complete brand and website for Olexa Education, and internal stakeholders are thrilled with the results. The team is flexible and accommodating, and they deliver work on time. Web Inventers is passionate about their work, and they strive to deliver a perfect end product.",
  },
  {
    quote: "They understood the bigger picture, not just the website design.",
    body: "Web Inventers revamped Roncelli's branding, website structure, UX, and storytelling. The team met deadlines, communicated effectively, and explored new designs that aligned with the client's vision. Moreover, they understood the bigger picture and were collaborative and easy to work with.",
  },
];


/** Google's official multicolour wordmark (public/logos/google-wordmark.svg,
 *  from the svgl brand library). Its four brand colours read on both light and
 *  dark surfaces, so it needs no plate behind it. */
function GoogleWordmark() {
  return (
    <Image
      src="/logos/google-wordmark.svg"
      alt="Google"
      width={272}
      height={92}
      unoptimized
      className="h-8 w-auto"
    />
  );
}

/** Trustpilot's official wordmark (public/logos/trustpilot-wordmark-white.svg,
 *  from the svgl brand library), in the white-lettered variant Trustpilot's
 *  brand kit specifies for dark backgrounds. The green star is unaltered. */
function TrustpilotWordmark() {
  return (
    <Image
      src="/logos/trustpilot-wordmark-white.svg"
      alt="Trustpilot"
      width={600}
      height={147}
      unoptimized
      className="h-7 w-auto"
    />
  );
}

/** Official BBB Accredited Business A+ seal (public/about/arating.webp, 529×342),
 *  supplied by Web Inventers. Shown as-is: its own white field and blue frame
 *  already carry it on the dark card. */
function BbbSeal() {
  return (
    <Image
      src="/about/arating.webp"
      alt="BBB Accredited Business, A+ rating"
      width={529}
      height={342}
      className="h-auto w-[128px]"
    />
  );
}

/** Official Clutch "Top Web Designers" badges (public/about/cluth.webp, 1215×360),
 *  supplied by Web Inventers — one image holding all three badges. */
function ClutchBadges() {
  return (
    <Image
      src="/about/cluth.webp"
      alt="Clutch Top Web Designers badges"
      width={1215}
      height={360}
      className="h-auto w-full max-w-[240px]"
    />
  );
}

/** Light testimonial cards. The static hairline border replaces the old
 *  animated blue trace — the card edge now simply holds still. */
const CARD_CLASS =
  "why-card group relative overflow-hidden rounded-[18px] border border-border bg-bg-alt p-6 sm:p-7";

/** Dark trust cards: the site's spotlight-panel base (#0B1330 → #05070C, as on
 *  the contact panel and "Have a Project in Mind?") lit by several saturated
 *  pools of the brand blues — Signal Blue, a brighter azure, cyan and indigo —
 *  so the colour reads vivid rather than a single dim wash. Each card's light
 *  enters from a different corner, so the three read as a set rather than
 *  three copies. A soft sheen along the top and a lit inner edge give the
 *  glassy finish. */
// min-h holds the row at the height it had before the badge images were
// scaled down — the images shrank, the cards should not have.
const DARK_CARD_CLASS =
  "why-card group relative min-h-[234px] overflow-hidden rounded-[18px] border border-white/15 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_18px_40px_-18px_rgba(27,90,240,0.55)] sm:p-7 before:pointer-events-none before:absolute before:inset-0 before:bg-[linear-gradient(180deg,rgba(255,255,255,0.10),transparent_38%)] before:content-['']";

const DARK_SHADES = [
  "bg-[radial-gradient(95%_120%_at_100%_0%,#3B82F6_0%,rgba(37,99,235,0.85)_22%,transparent_62%),radial-gradient(80%_110%_at_58%_62%,rgba(99,102,241,0.75),transparent_66%),radial-gradient(70%_95%_at_0%_100%,rgba(6,182,212,0.7),transparent_64%),linear-gradient(135deg,#0F1D4A,#060B1F)]",
  "bg-[radial-gradient(110%_95%_at_50%_0%,#3B82F6_0%,rgba(37,99,235,0.85)_24%,transparent_64%),radial-gradient(75%_100%_at_100%_100%,rgba(139,92,246,0.75),transparent_64%),radial-gradient(65%_90%_at_0%_90%,rgba(6,182,212,0.6),transparent_62%),linear-gradient(160deg,#0F1D4A,#060B1F)]",
  "bg-[radial-gradient(100%_120%_at_0%_100%,#3B82F6_0%,rgba(37,99,235,0.85)_22%,transparent_62%),radial-gradient(75%_100%_at_100%_0%,rgba(6,182,212,0.75),transparent_62%),radial-gradient(75%_95%_at_55%_45%,rgba(99,102,241,0.6),transparent_66%),linear-gradient(135deg,#060B1F,#0F1D4A)]",
];

/** Five filled stars in review gold. The stars are drawn for sight only;
 *  screen readers get the rating as text. */
function FiveStars() {
  return (
    <>
      <span className="flex gap-0.5 text-[#FBBF24]" aria-hidden="true">
        {Array.from({ length: 5 }, (_, i) => (
          <svg key={i} viewBox="0 0 20 20" fill="currentColor" className="size-4">
            <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
          </svg>
        ))}
      </span>
      <span className="sr-only">Rated 5 out of 5</span>
    </>
  );
}

type TestimonialVideo = {
  src: string;
  /** Still of the first frame, shown at once so the card is never an empty
   *  black box while the clip loads (and shown alone under reduced motion). */
  poster?: string;
};

/**
 * Silent looping clip filling a testimonial card, subject on the right. The
 * poster paints immediately; the clip itself starts fetching well before the
 * card scrolls into view (600px ahead) so it is ready to play on arrival, and
 * pauses once the card leaves. Never plays under reduced motion.
 *
 * Clips should be web-encoded with the index at the front ("faststart") so
 * playback can begin before the whole file has arrived.
 */
function VideoBackdrop({ src, poster }: TestimonialVideo) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const video = ref.current;
    if (!video || reduce) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { rootMargin: "600px 0px" }
    );
    io.observe(video);
    return () => io.disconnect();
  }, [reduce]);

  return (
    <>
      <video
        ref={ref}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover object-[center_20%]"
      />
      {/* Darkens the left, where the text sits, and clears toward the
          subject on the right. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,7,12,0.86)_0%,rgba(5,7,12,0.62)_42%,rgba(5,7,12,0)_78%)]"
      />
    </>
  );
}

/** The clips shown in the two testimonial cards, on every page that uses this
 *  section. Web-encoded (faststart) copies with posters, so they start fast. */
const DEFAULT_VIDEOS: TestimonialVideo[] = [
  { src: "/about/video-2-web.mp4", poster: "/about/video-2-poster.jpg" },
  { src: "/about/video-3-web.mp4", poster: "/about/video-3-poster.jpg" },
];

/** Award and certification badges for the strip under the cards, in display
 *  order. The files in public/awards are made from the originals: transparent
 *  margins trimmed, then rendered at three times their on-screen height with a
 *  high-quality filter and a light sharpen, so they stay crisp on retina
 *  screens and are served as-is (no second compression). Width and height are
 *  each file's pixel size, which keeps the aspect ratio.
 *
 *  `kind` sets the drawn height, so the row reads evenly: round and shield
 *  badges are tallest, wide text logos shorter, and logos on a solid colour
 *  block shorter still, since a full block outweighs an open badge. */
const AWARD_BADGES = [
  { src: "/awards/cgd.webp", alt: "CGD Certified", width: 310, height: 84, kind: "wordmark" },
  { src: "/awards/clutch-branding.webp", alt: "Clutch Top Branding Agencies 2021", width: 134, height: 144, kind: "badge" },
  { src: "/awards/clutch-web-designers.webp", alt: "Clutch Top Web Designers 2021", width: 136, height: 144, kind: "badge" },
  { src: "/awards/rgd-certified.webp", alt: "RGD Certified Member", width: 387, height: 84, kind: "wordmark" },
  { src: "/awards/semrush.webp", alt: "Semrush Certified Agency Partner", width: 146, height: 144, kind: "badge" },
  { src: "/awards/most-reviewed.webp", alt: "Most Reviewed Digital Marketing Agency", width: 99, height: 144, kind: "badge" },
  { src: "/awards/top-choice.webp", alt: "Top Choice Award 2022, Mark of Excellence", width: 134, height: 144, kind: "badge" },
  { src: "/awards/local-excellence.webp", alt: "Local Excellence 2022 Winner", width: 142, height: 144, kind: "badge" },
  { src: "/awards/rgd.webp", alt: "RGD, Designers Supporting Designers", width: 241, height: 96, kind: "plate" },
] as const;

const BADGE_HEIGHT = {
  badge: "h-10 lg:h-[52px]",
  wordmark: "h-5 lg:h-6",
  plate: "h-6 lg:h-7",
} as const;

/** Times the badge list repeats inside each half of the loop. Nine badges at
 *  a fixed gap come to about 1,150px — narrower than the container — so one
 *  run would let the empty end of the track slide into view. Two runs make
 *  each half wider than any screen the container reaches. */
const RUNS_PER_HALF = 2;

/**
 * The badges scrolling right to left under the cards, in a constant loop.
 *
 * Every badge is separated by the same fixed gap, including across the loop's
 * seam: each run ends with right padding equal to the gap, so the last badge
 * of one run sits exactly one gap from the first of the next. Two identical
 * halves slide by exactly -50% (the shared marquee keyframes), so the loop has
 * no visible restart. The track is promoted to its own GPU layer, so the
 * motion is a pure compositor slide with no repaints.
 *
 * Only the first run is exposed to assistive tech, so each badge is read once.
 * Hover pauses it; reduced motion freezes it via the global rule.
 */
function AwardsMarquee() {
  return (
    <div className="group mt-12 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)] lg:mt-14">
      <div className="flex w-max animate-marquee [animation-duration:32s] [will-change:transform] group-hover:[animation-play-state:paused]">
        {Array.from({ length: RUNS_PER_HALF * 2 }, (_, run) => (
          <ul
            key={run}
            aria-hidden={run > 0 || undefined}
            aria-label={run === 0 ? "Awards and certifications" : undefined}
            className="flex shrink-0 items-center gap-10 pr-10 lg:gap-14 lg:pr-14"
          >
            {AWARD_BADGES.map((badge) => (
              <li key={badge.src} className="shrink-0">
                <Image
                  src={badge.src}
                  alt={run === 0 ? badge.alt : ""}
                  width={badge.width}
                  height={badge.height}
                  unoptimized
                  className={`${BADGE_HEIGHT[badge.kind]} w-auto`}
                />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

/**
 * The three trust cards (Google & Trustpilot reviews, BBB, Clutch) with the
 * scrolling award badges under them. Part of "Why Web Inventers", and also
 * used on its own on the ad landing page.
 */
export function TrustBadges() {
  const [active, setActive] = useState<number | null>(null);
  const contentStyle = (i: number, dim = true) => {
    const isActive = active === i;
    return {
      transform: isActive ? "scale(1) translateY(0)" : "scale(0.97) translateY(3px)",
      opacity: isActive || !dim ? 1 : 0.75,
    };
  };

  return (
    <>
    {/* trust badges */}
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
      <div
        data-surface="dark"
        className={`${DARK_CARD_CLASS} ${DARK_SHADES[0]}`}
        onMouseEnter={() => setActive(2)}
        onMouseLeave={() => setActive(null)}
      >
        <div
          className="relative z-10 flex h-full flex-col justify-center gap-4 transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)]"
          style={contentStyle(2, false)}
        >
          <div className="flex items-center justify-between gap-4">
            <GoogleWordmark />
            <div className="flex flex-col items-end gap-1 text-right">
              <span className="text-[15px] font-semibold text-white">87 Reviews</span>
              <FiveStars />
            </div>
          </div>
          <div className="h-px bg-white/20" />
          <div className="flex items-center justify-between gap-4">
            <TrustpilotWordmark />
            <div className="flex flex-col items-end gap-1 text-right">
              <span className="text-[15px] font-semibold text-white">97+ verified reviews</span>
              <FiveStars />
            </div>
          </div>
        </div>
      </div>

      <div
        data-surface="dark"
        className={`${DARK_CARD_CLASS} ${DARK_SHADES[1]}`}
        onMouseEnter={() => setActive(3)}
        onMouseLeave={() => setActive(null)}
      >
        <div
          className="relative z-10 flex h-full flex-col items-center justify-center gap-5 text-center transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)]"
          style={contentStyle(3, false)}
        >
          <BbbSeal />
          <p className="text-[15px] leading-[1.45] font-semibold text-white">
            Performance and accessibility checks before launch
          </p>
        </div>
      </div>

      <div
        data-surface="dark"
        className={`${DARK_CARD_CLASS} ${DARK_SHADES[2]}`}
        onMouseEnter={() => setActive(4)}
        onMouseLeave={() => setActive(null)}
      >
        <div
          className="relative z-10 flex h-full flex-col items-center justify-center gap-4 text-center transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)]"
          style={contentStyle(4, false)}
        >
          <ClutchBadges />
          <h3 className="font-display text-[19px] leading-[1.3] font-bold text-white">
            Clutch Top Web Design Agency
          </h3>
          <p className="font-mono text-[13px] text-white/60">2023, 2024, 2025, 2026</p>
        </div>
      </div>
    </div>

    <AwardsMarquee />
    </>
  );
}

type WhyUsProps = {
  /** One clip per testimonial card, in order. Defaults to the shared clips. */
  testimonialVideos?: TestimonialVideo[];
};

export default function WhyUs({ testimonialVideos = DEFAULT_VIDEOS }: WhyUsProps = {}) {
  const [active, setActive] = useState<number | null>(null);

  /** Hover lift for a card's content. `dim` also fades it to 75% until
   *  hovered — kept for the video cards, while the trust cards always show at
   *  full strength. */
  const contentStyle = (i: number, dim = true) => {
    const isActive = active === i;
    return {
      transform: isActive ? "scale(1) translateY(0)" : "scale(0.97) translateY(3px)",
      opacity: isActive || !dim ? 1 : 0.75,
    };
  };

  return (
    <section className="bg-bg-alt pt-14 pb-18 lg:pt-[104px] lg:pb-[140px]" id="about">
      <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8">
        {/* centered heading */}
        <div className="mx-auto mb-14 max-w-[640px] text-center sm:mb-20">
          <span className="mb-2.5 block text-xs font-bold tracking-[0.18em] text-accent-2 uppercase">
            Why Web Inventers
          </span>
          <h2 className="font-display text-[clamp(23px,3.7vw,42px)] leading-[1.06] font-extrabold tracking-[-0.02em]">
            A technology partner, <span className="text-accent">not a template shop</span>
          </h2>
        </div>

        {/* video testimonials — a clip fills the card when one is passed in */}
        <div className="mb-4 grid grid-cols-1 gap-4 sm:mb-5 lg:grid-cols-2 lg:gap-5">
          {VIDEO_TESTIMONIALS.map((t, i) => {
            const video = testimonialVideos?.[i];
            return (
              <div
                key={t.quote}
                data-surface={video ? "dark" : undefined}
                className={
                  video
                    ? "why-card group relative overflow-hidden rounded-[18px] border border-white/10 bg-[#05070C] p-6 sm:p-7"
                    : CARD_CLASS
                }
                onMouseEnter={() => setActive(i)}
                onMouseLeave={() => setActive(null)}
              >
                {video && <VideoBackdrop {...video} />}
                {/* Text holds the left ~64% of the card, leaving the right to
                    the subject of the clip (or clear space without one). Type
                    is sized so the card reads as a wide rectangle. */}
                <div
                  className="relative z-10 transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)] lg:max-w-[64%]"
                  style={contentStyle(i)}
                >
                  <p
                    className={`mb-3 text-[clamp(16px,1.4vw,19px)] leading-[1.35] font-medium italic ${
                      video ? "text-white" : "text-ink"
                    }`}
                  >
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <p className={`text-[13.5px] leading-[1.55] ${video ? "text-white/80" : "text-ink-dim"}`}>
                    {t.body}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <TrustBadges />
      </div>
    </section>
  );
}
