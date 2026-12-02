import Header from "@/components/header";
import "./globals.css";
import { DM_Sans, Nanum_Gothic_Coding } from "next/font/google";
import ActiveSectionContextProvider from "@/context/active-section-context";
import Footer from "@/components/footer";
import ThemeSwitch from "@/components/theme-switch";
import ThemeContextProvider from "@/context/theme-context";
import { Toaster } from "react-hot-toast";
import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { profile } from "@/lib/profile";
import { getSiteUrl } from "@/lib/site";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

const nanumGothicCoding = Nanum_Gothic_Coding({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-nanum-gothic-coding",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Biswas Khayargoli — Software Engineer",
    template: "%s · Biswas Khayargoli",
  },
  description:
    "Biswas Khayargoli builds web apps, mobile apps, and AI features. Ten years shipping products with Next.js, React Native, and retrieval systems.",
  alternates: {
    canonical: "/",
  },
  authors: [{ name: profile.name, url: siteUrl }],
  openGraph: {
    title: "Biswas Khayargoli — Software Engineer",
    description:
      "Web apps, mobile apps, and AI features that hold up in production.",
    url: siteUrl,
    siteName: profile.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Biswas Khayargoli — Software Engineer",
    description:
      "Web apps, mobile apps, and AI features that hold up in production.",
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: "Software Engineer",
  url: siteUrl,
  email: profile.email,
  sameAs: [profile.linkedin, profile.github, profile.upwork],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`!scroll-smooth ${nanumGothicCoding.variable}`}>
      <body
        className={`${dmSans.className} bg-gray-50 text-gray-950 relative overflow-x-clip pt-28 sm:pt-36 dark:bg-gray-900 dark:text-gray-50 dark:text-opacity-90`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <div className="bg-[#fbe2e3] absolute top-[-6rem] -z-10 right-[11rem] h-[31.25rem] w-[31.25rem] rounded-full blur-[10rem] sm:w-[68.75rem] dark:bg-[#946263]"></div>
        <div className="bg-[#dbd7fb] absolute top-[-1rem] -z-10 left-[-35rem] h-[31.25rem] w-[50rem] rounded-full blur-[10rem] sm:w-[68.75rem] md:left-[-33rem] lg:left-[-28rem] xl:left-[-15rem] 2xl:left-[-5rem] dark:bg-[#676394]"></div>

        <ThemeContextProvider>
          <ActiveSectionContextProvider>
            <Header />
            {children}
            <Footer />

            <Toaster position="top-right" />
            <ThemeSwitch />
          </ActiveSectionContextProvider>
        </ThemeContextProvider>
        <Analytics />
      </body>
    </html>
  );
}
