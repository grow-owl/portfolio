import { Inter, Playfair_Display } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://www.growowl.online"),
  title: "GrowOwl | We Help Local Businesses Grow Online",
  description:
    "GrowOwl helps local businesses grow online through Google, social media, and smarter software. Custom high-performance websites and digital tools designed to increase sales.",
  keywords: [
    "web development agency",
    "web design company",
    "web design agency",
    "digital marketing agency",
    "seo marketing services",
    "seo agency",
    "search engine optimization agency",
    "local seo services",
    "full stack web development",
    "react nextjs developer agency",
    "ecommerce website builder",
    "custom web application agency",
    "lead generation agency",
    "ui ux design studio",
    "pay per click ppc management",
    "conversion rate optimization cro",
    "best web design studio India",
    "web development agency in Siliguri",
    "web development agency in West Bengal",
    "digital marketing agency Siliguri",
    "digital marketing agency West Bengal",
    "video marketing agency Siliguri",
    "video marketing agency West Bengal",
    "seo agency Siliguri",
    "seo agency West Bengal",
    "social media marketing North Bengal",
    "social media marketing West Bengal",
    "social media marketing in affordable price",
    "affordable social media marketing West Bengal",
    "digital marketing in affordable price",
    "affordable digital marketing West Bengal",
    "freelance website builder",
    "freelance full stack developer",
    "freelance seo specialist",
    "MERN stack web developer",
    "custom website builder India",
    "high speed website developer",
    "growth marketing agency",
  ],
  authors: [{ name: "GrowOwl Studio", url: "https://www.growowl.online" }],
  creator: "GrowOwl Studio",
  publisher: "GrowOwl Studio",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    url: "https://www.growowl.online/",
    title: "GrowOwl | We Help Local Businesses Grow Online",
    description:
      "GrowOwl helps local businesses grow online through Google, social media, and smarter software. Custom high-performance websites and digital tools designed to increase sales.",
    siteName: "GrowOwl Studio",
    images: [
      {
        url: "https://www.growowl.online/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "GrowOwl Studio | We Help Local Businesses Grow Online",
      },
    ],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    url: "https://www.growowl.online/",
    title: "GrowOwl | We Help Local Businesses Grow Online",
    description:
      "GrowOwl helps local businesses grow online through Google, social media, and smarter software. Custom high-performance websites and digital tools designed to increase sales.",
    images: ["https://www.growowl.online/images/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/favicon.png", sizes: "512x512", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: "/favicon-48x48.png",
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/site.webmanifest",
};

export const viewport = {
  themeColor: "#ebe8e4",
  width: "device-width",
  initialScale: 1,
};

const jsonLdGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": "https://www.growowl.online/#localbusiness",
      name: "GrowOwl Studio",
      alternateName: "GrowOwl Digital Agency",
      url: "https://www.growowl.online",
      logo: "https://www.growowl.online/favicon-48x48.png",
      image: "https://www.growowl.online/images/og-image.png",
      telephone: "+918609504186",
      priceRange: "$$",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Siliguri, North Bengal",
        addressLocality: "Siliguri",
        addressRegion: "West Bengal",
        postalCode: "734003",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 26.7271,
        longitude: 88.3953,
      },
      areaServed: [
        { "@type": "State", name: "West Bengal" },
        { "@type": "City", name: "Siliguri" },
        { "@type": "City", name: "Kolkata" },
        { "@type": "City", name: "Durgapur" },
        { "@type": "City", name: "Asansol" },
        { "@type": "City", name: "Darjeeling" },
        { "@type": "Country", name: "India" },
      ],
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: "00:00",
          closes: "23:59",
        },
      ],
      sameAs: [
        "https://www.instagram.com/growowl.online/",
        "https://www.linkedin.com/company/growowl",
        "https://x.com/growowl",
        "https://www.youtube.com/@growowl",
        "https://www.facebook.com/growowl",
      ],
      description:
        "GrowOwl is a West Bengal-based web development, web design, video marketing, and SEO digital marketing agency headquartered in Siliguri. We serve businesses across Siliguri, Kolkata, North Bengal, and all of West Bengal & India with custom React & Next.js web apps, affordable social media marketing, viral reels, and SEO lead generation funnels.",
    },
    {
      "@type": "Organization",
      "@id": "https://www.growowl.online/#organization",
      name: "GrowOwl Studio",
      url: "https://www.growowl.online",
      logo: "https://www.growowl.online/favicon-48x48.png",
      sameAs: [
        "https://www.instagram.com/growowl.online/",
        "https://www.linkedin.com/company/growowl",
        "https://x.com/growowl",
        "https://www.youtube.com/@growowl",
        "https://www.facebook.com/growowl",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://www.growowl.online/#website",
      url: "https://www.growowl.online",
      name: "GrowOwl Studio",
      publisher: {
        "@id": "https://www.growowl.online/#organization",
      },
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="icon" type="image/png" sizes="48x48" href="/favicon-48x48.png" />
        <link rel="icon" type="image/png" sizes="96x96" href="/favicon-96x96.png" />
        <link rel="icon" type="image/png" sizes="512x512" href="/favicon.png" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdGraph) }}
        />
      </head>
      <body
        className="font-sans antialiased bg-cream text-ink"
        suppressHydrationWarning
      >
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}

