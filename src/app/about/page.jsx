import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import About from "../../components/About";
import Process from "../../components/Process";
import Testimonials from "../../components/Testimonials";
import Contact from "../../components/Contact";

export const metadata = {
  title: "About GrowOwl Studio | Freelance Web Developers & Designers",
  description:
    "Learn about GrowOwl Studio, a dedicated freelance website builder and custom full-stack developer collective crafting high-converting sites.",
  keywords: [
    "about GrowOwl studio",
    "freelance web development collective",
    "custom website builder India",
    "full stack developer team",
  ],
  alternates: {
    canonical: "https://www.growowl.online/about",
  },
  openGraph: {
    title: "About GrowOwl Studio | Freelance Web Developers & Designers",
    description:
      "A collective of strategic freelance designers and full stack developers who believe great digital work should be felt, not just seen.",
    url: "https://www.growowl.online/about",
    siteName: "GrowOwl Studio",
    type: "website",
    images: [
      {
        url: "https://www.growowl.online/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "About GrowOwl Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About GrowOwl Studio | Freelance Web Developers & Designers",
    description:
      "A collective of strategic freelance designers and full stack developers who believe great digital work should be felt, not just seen.",
    images: ["https://www.growowl.online/images/og-image.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.growowl.online",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "About Us",
          item: "https://www.growowl.online/about",
        },
      ],
    },
  ],
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main>
        <About sectionNumber="/001/" />
        <Process sectionNumber="/002/" />
        <Testimonials sectionNumber="/003/" />
        <Contact sectionNumber="/004/" />
      </main>
      <Footer />
    </>
  );
}
