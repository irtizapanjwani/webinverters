/** What a project card shows on hover. Client sites have a full-page
 *  homepage screenshot (`shot`, 800px wide, any height) that scrolls from top
 *  to bottom; concept projects have their site from app/showcase (`site`),
 *  shown live and scaled down. Used by the landing page grid (LpWork) and the
 *  homepage Featured Work cards. */
export type Preview = { shot?: { src: string; w: number; h: number }; site?: string };

export const PREVIEWS: Record<string, Preview> = {
  "bwaraat-academy-lms": { shot: { src: "/portfolio/bwaraat-full.webp", w: 800, h: 2682 } },
  "vekat-group": { shot: { src: "/portfolio/vekat-full.webp", w: 800, h: 3013 } },
  "home-bridge-cooperative": { shot: { src: "/portfolio/homebridge-full-v2.webp", w: 800, h: 4512 } },
  "jrapha-care-pharmacy": { shot: { src: "/portfolio/jrapha-full.webp", w: 800, h: 4551 } },
  "smarty-parrot": { shot: { src: "/portfolio/smartyparrot-full.webp", w: 800, h: 2402 } },
  "amplify-total-experience": { shot: { src: "/portfolio/amplify-full.webp", w: 800, h: 3554 } },
  "raga-fashion": { shot: { src: "/portfolio/raga-full.webp", w: 800, h: 3815 } },
  "le-leo-residences": { shot: { src: "/portfolio/leleo-full.webp", w: 800, h: 4316 } },
  "maren-fashion-store": { site: "/showcase/maren/" },
  "waybill-logistics": { site: "/showcase/waybill/" },
  "tempo-fitness-app": { site: "/showcase/tempo/" },
  "courtside-booking": { site: "/showcase/courtside/" },
  "ledgerly-finance": { site: "/showcase/ledgerly/" },
  "saffron-table": { site: "/showcase/saffron/" },
};
