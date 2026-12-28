import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const personName = "Nijamuddin Ansari";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Nijamuddin Ansari (Nizam) | Software Engineer in Giridih, Jharkhand",
    template: "%s | Nijamuddin Ansari",
  },
  description:
    "Nijamuddin Ansari is a Full Stack Software Engineer, MERN developer and Flutter developer in Giridih, Jharkhand, building web and mobile applications, APIs and cloud deployments.",
  keywords: [
    "Nijamuddin Ansari",
    "Nizamuddin Ansari",
    "Nizam",
    "NIZX",
    "NIZXCIPHER",
    "software engineer in Giridih",
    "software developer in Jharkhand",
    "software engineer near Giridih",
    "Flutter developer Giridih",
    "MERN stack developer Jharkhand",
    "Full Stack Developer Kolkata",
  ],
  authors: [{ name: personName, url: siteUrl }],
  creator: personName,
  publisher: personName,
  category: "technology",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "profile",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Nijamuddin Ansari Portfolio",
    title: "Nijamuddin Ansari | Software Engineer",
    description:
      "Full Stack, MERN and Flutter Software Engineer from Giridih, Jharkhand.",
    images: [
      {
        url: "/icon.svg",
        width: 64,
        height: 64,
        alt: "NIZXCIPHER identity of Nijamuddin Ansari",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Nijamuddin Ansari | Software Engineer",
    description:
      "Full Stack, MERN and Flutter Software Engineer in Giridih, Jharkhand.",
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
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${siteUrl}/#nijamuddin-ansari`,
  name: "Nijamuddin Ansari",
  alternateName: ["Nizam", "Nizamuddin Ansari", "NIZX", "NIZXCIPHER"],
  url: siteUrl,
  image: `${siteUrl}/icon.svg`,
  email: "mailto:nizamji100@gmail.com",
  jobTitle: "Full Stack Software Engineer",
  description:
    "Full Stack Developer specializing in MERN, Flutter, REST APIs, payment integration, RBAC, AWS and VPS deployment.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Giridih",
    addressRegion: "Jharkhand",
    addressCountry: "IN",
  },
  homeLocation: {
    "@type": "Place",
    name: "Giridih, Jharkhand, India",
  },
  workLocation: {
    "@type": "Place",
    name: "Kolkata, West Bengal, India",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Brainware University",
  },
  knowsAbout: [
    "JavaScript",
    "TypeScript",
    "Dart",
    "Flutter",
    "React",
    "Next.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "REST APIs",
    "AWS",
    "Firebase",
    "Payment Integration",
  ],
  sameAs: [
    "https://www.linkedin.com/in/nijamuddinansari",
    "https://github.com/nizxcoder",
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  url: `${siteUrl}/`,
  name: "Nijamuddin Ansari Portfolio",
  alternateName: "NIZX Software Engineer Portfolio",
  description:
    "Portfolio and software engineering services of Nijamuddin Ansari.",
  inLanguage: "en-IN",
  publisher: { "@id": `${siteUrl}/#nijamuddin-ansari` },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([personSchema, websiteSchema]),
          }}
        />
        {children}
      </body>
    </html>
  );
}
