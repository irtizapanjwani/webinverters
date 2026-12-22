import type { Metadata } from "next";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import PageHero from "../components/PageHero";
import AboutStory from "../components/AboutStory";
import AboutStats from "../components/AboutStats";
import OurTeam from "../components/OurTeam";
import WhyUs from "../components/WhyUs";
import FAQ from "../components/FAQ";
import ContactSection from "../components/ContactSection";
import Locations from "../components/Locations";

export const metadata: Metadata = {
  title: "About — Web Inventers",
  description:
    "Web Inventers is a full-service digital agency engineering websites, apps, and brands that move businesses forward.",
};

export default function AboutPage() {
  return (
    <div className="relative w-full bg-bg">
      {/* Dark hero backdrop — gives the navbar the same transparent/white text
          look as the landing and portfolio pages */}
      <div className="absolute inset-x-0 top-0 z-0 h-[340px] bg-ink lg:h-[400px]" />

      <Nav />

      <main id="top" className="relative z-10">
        <PageHero
          eyebrow="About Us"
          title="About Web Inventers"
          description="Web Inventers is a full-service digital agency engineering websites, apps, and brands that move businesses forward."
        />

        {/* Who We Are / Our Vision / Our Mission — pinned scroll story */}
        <AboutStory />

        {/* "Digits Don't Lie" — the four track-record figures (grey band) */}
        <AboutStats />

        {/* Hairline between the two grey bands now that the industries strip
            has moved to the home page */}
        <div aria-hidden="true" className="bg-bg-alt">
          <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8">
            <div className="border-t border-border" />
          </div>
        </div>

        {/* The landing page's "Why Web Inventers" section, with a clip in each
            testimonial card (the landing page keeps the plain cards).
            ⚠ DEMO: video-2 and video-3 testimonials,
            used only to preview the layout — replace before launch. */}
        <WhyUs
          testimonialVideos={[
            { src: "/about/video-2-web.mp4", poster: "/about/video-2-poster.jpg" },
            { src: "/about/video-3-web.mp4", poster: "/about/video-3-poster.jpg" },
          ]}
        />

        {/* Our Team — heading rises away, portrait row travels sideways */}
        <OurTeam />

        {/* Frequently Asked Questions, from public/faqs.txt */}
        <FAQ />

        {/* The Contact page's "Start the Conversation" form, above the footer on
            every page */}
        <ContactSection as="h2" className="pb-20 lg:pb-24" />
        {/* "Collaborating With Clients Across The Globe" — the office cards,
            above the footer on every page, as on the Contact page */}
        <Locations />
      </main>

      {/* Carries the "Let's build something awesome!" scroller beneath it */}
      <Footer />
    </div>
  );
}
