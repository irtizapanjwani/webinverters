"use client";

import { useReducedMotion } from "framer-motion";
import { BrandMark3D } from "../components/LeadPopup";

/** The site's floating 3D "W" mark, perched on the corner of the hero's
 *  quote panel. */
export default function HeroMark() {
  const reduce = useReducedMotion();
  return (
    <BrandMark3D
      reduce={!!reduce}
      className="pointer-events-none absolute -top-14 -right-6 z-20 w-[150px] sm:-top-16 sm:-right-10 sm:w-[190px]"
    />
  );
}
