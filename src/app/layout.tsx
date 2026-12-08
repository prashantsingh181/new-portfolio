import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import RevealObserver from "@/components/ui/RevealObserver";
import WhatsAppButton from "@/components/WhatsAppButton";
import { person, SITE_URL } from "@/data/profile";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title = `${person.name} — ${person.title}`;

/** Microsoft Clarity project (same one the previous portfolio used). */
const CLARITY_ID = "zptefnouh4";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: title,
    template: `%s · ${person.name}`,
  },
  description: person.description,
  keywords: [
    person.name,
    "senior frontend engineer",
    "React",
    "Next.js",
    "TypeScript",
    "web performance",
    "Core Web Vitals",
    "technical SEO",
  ],
  authors: [{ name: person.name, url: SITE_URL }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    title,
    description: person.description,
    siteName: person.name,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: person.description,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: person.name,
  jobTitle: person.title,
  url: SITE_URL,
  email: `mailto:${person.email}`,
  address: { "@type": "PostalAddress", addressRegion: "Delhi NCR", addressCountry: "IN" },
  worksFor: { "@type": "Organization", name: "HT Media (Shine.com)" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "SRM Institute of Science and Technology" },
  knowsAbout: ["React", "Next.js", "TypeScript", "Web performance", "Technical SEO", "Micro-frontends"],
  sameAs: [person.github, person.linkedin],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col pb-24">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {children}
        <WhatsAppButton />
        <RevealObserver />
        {process.env.NODE_ENV === "production" && (
          <Script id="ms-clarity" strategy="afterInteractive">
            {`(function(c,l,a,r,i,t,y){
c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window, document, "clarity", "script", "${CLARITY_ID}");`}
          </Script>
        )}
      </body>
    </html>
  );
}
