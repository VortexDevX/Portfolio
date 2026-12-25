import "./globals.css";
import localFont from "next/font/local";
import MotionProvider from "../components/MotionProvider";
import { education, profile } from "../data/experience";

const PERSON_JSON_LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  alternateName: profile.fullName,
  jobTitle: profile.role,
  url: profile.siteUrl,
  email: `mailto:${profile.email}`,
  description: profile.summary,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Ahmedabad",
    addressCountry: "IN",
  },
  alumniOf: education.map((item) => ({
    "@type": "CollegeOrUniversity",
    name: item.institution,
  })),
  sameAs: [profile.github, profile.linkedin],
}).replace(/</g, "\\u003c");

const body = localFont({
  src: "./fonts/IBMPlexSans-Variable.woff2",
  display: "swap",
  variable: "--font-body",
  weight: "100 700",
});

const display = localFont({
  src: "./fonts/SpaceGrotesk-Variable.woff2",
  display: "swap",
  variable: "--font-display",
  weight: "300 700",
});

const mono = localFont({
  src: "./fonts/JetBrainsMono-Variable.woff2",
  display: "swap",
  variable: "--font-mono",
  weight: "100 800",
});

export const metadata = {
  metadataBase: new URL("https://vxdev.in/"),
  title: "Vaibhav Patel — Full-Stack Developer",
  description:
    "Full-Stack Developer and Computer Engineering student in Ahmedabad building multi-tenant SaaS, real-time dashboards, and backend APIs with React, Next.js, Node.js, TypeScript, MongoDB, and PostgreSQL.",
  keywords: [
    "Vaibhav Patel",
    "Full-Stack Developer",
    "Computer Engineering",
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Express.js",
    "MongoDB",
    "PostgreSQL",
    "Multi-Tenant SaaS",
    "Ahmedabad",
  ],
  authors: [{ name: "Vaibhav Patel", url: "https://vxdev.in/" }],
  creator: "Vaibhav Patel",
  icons: {
    icon: [
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48" },
      { url: "/icon.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    url: "https://vxdev.in/",
    siteName: "Vaibhav Patel",
    title: "Vaibhav Patel — Full-Stack Developer",
    description:
      "Multi-tenant SaaS, real-time dashboards, and backend APIs built with React, Next.js, Node.js, TypeScript, MongoDB, and PostgreSQL.",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og.png?v=2",
        width: 1200,
        height: 630,
        alt: "Vaibhav Patel — Full-Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vaibhav Patel — Full-Stack Developer",
    description:
      "Multi-tenant SaaS, real-time dashboards, and backend APIs built with React, Next.js, Node.js, TypeScript, MongoDB, and PostgreSQL.",
    images: ["/og.png?v=2"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#F7F6F2",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${body.variable} ${display.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-canvas text-ink font-sans antialiased overflow-x-clip selection:bg-accent-soft selection:text-accent">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: PERSON_JSON_LD }}
        />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
