"use client";

import { useEffect, useRef, useState } from "react";

/** The width the site is drawn at before it is scaled into the card, so the
 *  preview shows the desktop layout, like the screenshots beside it. */
const VIEW_W = 1440;

/** Scroll speed down the page, in pixels per millisecond. */
const DOWN_SPEED = 0.55;
/** Time to glide back to the top when the card is left, in milliseconds. */
const UP_MS = 700;

/**
 * A live, scaled-down view of one of the concept sites in app/showcase,
 * drawn in a frame that fills its card. When `active` is true the site
 * scrolls slowly from top to bottom, so the visitor sees every section; when
 * it turns false it glides back to the top. With reduced motion it stays put.
 *
 * The frame is decorative: it takes no clicks or focus, and the card around
 * it carries the project's name and the link to the full site.
 */
export default function SitePreview({ src, title, active, aspect }: { src: string; title: string; active: boolean; aspect: number }) {
  const box = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const [scale, setScale] = useState(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / VIEW_W));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const win = frame.current?.contentWindow;
    if (!loaded || !win) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let doc: Document;
    try {
      doc = win.document;
    } catch {
      return;
    }
    const start = win.scrollY;
    const end = active ? Math.max(0, doc.documentElement.scrollHeight - win.innerHeight) : 0;
    const distance = end - start;
    if (distance === 0) return;

    const duration = active ? Math.abs(distance) / DOWN_SPEED : UP_MS;
    const ease = active ? (t: number) => t : (t: number) => 1 - Math.pow(1 - t, 3);
    const t0 = performance.now();
    let raf = 0;
    const step = (now: number) => {
      const t = Math.min(1, (now - t0) / duration);
      win.scrollTo(0, start + distance * ease(t));
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [active, loaded]);

  return (
    <div ref={box} className="absolute inset-0 overflow-hidden">
      {scale > 0 && (
        <iframe
          ref={frame}
          src={src}
          title={title}
          loading="lazy"
          tabIndex={-1}
          aria-hidden="true"
          onLoad={() => setLoaded(true)}
          className={`pointer-events-none absolute top-0 left-0 origin-top-left border-0 transition-opacity duration-500 ${loaded ? "opacity-100" : "opacity-0"}`}
          style={{ width: VIEW_W, height: Math.round(VIEW_W / aspect), transform: `scale(${scale})` }}
        />
      )}
    </div>
  );
}
