import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import PlatformMarquee from "../components/PlatformMarquee";
import Services from "../components/Services";
import VideoSolutions from "../components/VideoSolutions";
import WatchOurWork from "../components/WatchOurWork";
import Work from "../components/Work";
import Collaborations from "../components/Collaborations";
import ClientMarquee from "../components/ClientMarquee";
import Footer from "../components/Footer";

import { getCmsData } from "../lib/cms";

export const revalidate = 3600;

export const metadata = {
  alternates: {
    canonical: "https://www.growowl.online/",
    languages: {
      "x-default": "https://www.growowl.online/",
      en: "https://www.growowl.online/",
    },
  },
};

const homeFaqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://www.growowl.online/#faq",
  mainEntity: [
    {
      "@type": "Question",
      name: "How long does a typical web development or design project take?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Most web development and web design projects are completed within 2 to 8 weeks depending on complexity. Landing pages take 1-2 weeks, custom business websites take 2-3 weeks, and complex full-stack web applications take 4-8 weeks.",
      },
    },
    {
      "@type": "Question",
      name: "What makes GrowOwl different from other web design and digital marketing agencies?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We build 100% custom-engineered websites using React and Next.js rather than slow templates or bloated page builders. Every site comes with built-in technical SEO, sub-second load times, and direct access to senior developers and designers.",
      },
    },
    {
      "@type": "Question",
      name: "Do your web development services include SEO and Digital Marketing?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes! All our web development and web design projects include foundational technical SEO, clean HTML5 structure, schema JSON-LD data, fast page speeds, and sitemap indexing to ensure your business ranks high on Google, Bing, and AI search engines.",
      },
    },
    {
      "@type": "Question",
      name: "Can you build custom full-stack web applications and e-commerce stores?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Absolutely. We engineer custom React and Next.js frontends paired with Node.js, Express, and MongoDB backends, as well as bespoke e-commerce solutions, booking portals, and interactive web tools.",
      },
    },
  ],
};

export default async function Home() {
  const [reels, projects, categories] = await Promise.all([
    getCmsData("reels"),
    getCmsData("projects"),
    getCmsData("categories"),
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqJsonLd) }}
      />
      <Navbar />
      <main>
        <Hero />
        <PlatformMarquee />
        <Services sectionNumber="/002/" isLanding={true} />
        <VideoSolutions sectionNumber="/003/" categories={categories} />
        <WatchOurWork sectionNumber="/004/" videos={reels} />
        <Work sectionNumber="/005/" initialProjects={projects} />
        <Collaborations />
        <ClientMarquee />
      </main>
      <Footer />
    </>
  );
}

