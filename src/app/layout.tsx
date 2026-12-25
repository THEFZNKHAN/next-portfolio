import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { achievements, education, experience, person, projects, site, skills } from "@/data/profile";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s · ${person.name}` },
  description: site.description,
  keywords: site.keywords,
  authors: [{ name: person.name, url: site.url }],
  creator: person.name,
  alternates: {
    canonical: "/",
    // Points AI search tools at the plain-text profile.
    types: { "text/plain": [{ url: "/llms.txt", title: "Profile for AI search tools" }] },
  },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: person.name,
    title: site.title,
    description: site.description,
    locale: "en_US",
    firstName: "Faizan",
    lastName: "Khan",
    username: "thefznkhan",
  },
  twitter: {
    card: "summary_large_image",
    creator: site.twitter,
    site: site.twitter,
    title: site.title,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "dark",
};

// Structured data: a ProfilePage about one Person, plus the site and the projects.
const personId = `${site.url}/#person`;
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${site.url}/#profile`,
      url: site.url,
      name: site.title,
      description: site.description,
      // Google asks for a full date-time here; the bare date in site.updated is flagged.
      dateModified: `${site.updated}T00:00:00+05:30`,
      inLanguage: "en",
      mainEntity: { "@id": personId },
      isPartOf: { "@id": `${site.url}/#website` },
      primaryImageOfPage: `${site.url}/opengraph-image`,
    },
    {
      "@type": "Person",
      "@id": personId,
      name: person.name,
      givenName: "Faizan",
      familyName: "Khan",
      alternateName: [person.fullName, person.handle, person.handle.toLowerCase()],
      url: site.url,
      image: `${site.url}/opengraph-image`,
      email: person.email || undefined,
      jobTitle: experience[0].roles[0].title,
      description: person.pitch,
      worksFor: { "@type": "Organization", name: experience[0].company, url: "https://www.whatbytes.com/" },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: education.school,
        address: { "@type": "PostalAddress", addressLocality: "Greater Noida", addressCountry: "IN" },
      },
      hasCredential: [
        {
          "@type": "EducationalOccupationalCredential",
          credentialCategory: "degree",
          name: education.degree,
          educationalLevel: "Bachelor",
          recognizedBy: { "@type": "CollegeOrUniversity", name: education.school },
        },
        ...achievements
          .filter((a) => a.certification)
          .map((a) => ({
            "@type": "EducationalOccupationalCredential",
            credentialCategory: "certificate",
            name: a.title,
            recognizedBy: { "@type": "Organization", name: a.detail.replace("Certification by ", "") },
          })),
      ],
      award: achievements
        .filter((a) => !a.certification && !a.title.includes("LeetCode"))
        .map((a) => `${a.title}: ${a.detail}`),
      subjectOf: person.resume
        ? { "@type": "DigitalDocument", name: `${person.fullName} resume`, url: `${site.url}${person.resume}`, encodingFormat: "application/pdf" }
        : undefined,
      homeLocation: {
        "@type": "Place",
        address: { "@type": "PostalAddress", addressLocality: "New Delhi", addressCountry: "IN" },
      },
      knowsAbout: skills.flatMap((g) => g.items),
      sameAs: person.links.map((l) => l.href),
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: person.name,
      alternateName: person.handle.toLowerCase(),
      inLanguage: "en",
      publisher: { "@id": personId },
    },
    {
      "@type": "ItemList",
      "@id": `${site.url}/#projects`,
      name: "Projects",
      itemListElement: projects.map((p, i) => {
        const live = p.links.find((l) => l.label !== "Source");
        const source = p.links.find((l) => l.label === "Source");
        return {
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "CreativeWork",
            name: p.name,
            description: p.summary,
            keywords: p.stack.join(", "),
            creator: { "@id": personId },
            ...(live ? { url: live.href } : {}),
            ...(source ? { sameAs: source.href } : {}),
          },
        };
      }),
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
      <body className="min-h-svh">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
    </html>
  );
}
