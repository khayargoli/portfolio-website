import React from "react";
import { CgWorkAlt } from "react-icons/cg";
import { FaReact } from "react-icons/fa";
import { LuGraduationCap } from "react-icons/lu";
import { StaticImageData } from "next/image";
import work from "@/public/4.png";
import keybalance from "@/public/3.png";
import baako from "@/public/5.png";
import bluesky from "@/public/bluesky-app.png";
import barabar from "@/public/7.png";
import bored from "@/public/bored2.jpg";
import fizno from "@/public/fizno-ai.jpg";
import vybestamps from "@/public/vybestamps.png";
import stampoutspiking from "@/public/stampoutspiking.jpg";
import askmypdfs from "@/public/askmypdfs.png";

export const links = [
  {
    name: "Home",
    hash: "#home",
  },
  {
    name: "About",
    hash: "#about",
  },
  {
    name: "Projects",
    hash: "#projects",
  },
  {
    name: "Skills",
    hash: "#skills",
  },
  {
    name: "Experience",
    hash: "#experience",
  },
  {
    name: "Contact",
    hash: "#contact",
  },
] as const;

export const experiencesData = [
  {
    title: "London Metropolitan University Graduate",
    location: "BSC.IT (Computing)",
    description:
      "I undergraduated and immediately got a job as a junior software engineer.",
    icon: React.createElement(LuGraduationCap),
    date: "2016",
  },
  {
    title: "Junior Software Engineer",
    location: "IT@Himalaya (PROCIT)",
    description:
      "I worked as a junior mobile developer for 4 years, led a team of 4 developers to plan and build custom web apps for industrial clients.",
    icon: React.createElement(CgWorkAlt),
    date: "2016 - 2020",
  },
  {
    title: "London Metropolitan University Graduate",
    location: "MSC.IT (Data Analytics)",
    description:
      "I freelanced throughout my studies, and later advanced my expertise with data science and analytics.",
    icon: React.createElement(LuGraduationCap),
    date: "2019 - 2022",
  },
  {
    title: "Freelance Software Engineer",
    location: "Upwork",
    description:
      "I'm now a full-time freelance software engineer. I work directly with clients and stay with a product from the first brief through launch. I'm open to full-time opportunities.",
    icon: React.createElement(FaReact),
    date: "2020 - present",
  },
] as const;

export type ProjectItem = {
  title: string;
  category: string;
  description: string;
  role: string;
  tags: string[];
  imageUrl: StaticImageData;
  link: string;
  featured: boolean;
  caseStudy?: string;
};

export const projectsData: ProjectItem[] = [
  {
    title: "AskMyPDFs",
    category: "PDF RAG chat",
    description:
      "Upload PDFs, ask questions, and get answers that cite the page they came from. Hybrid retrieval, a FastAPI ingest worker, and a separate library for each user.",
    role: "Designed and built the product",
    tags: ["Next.js", "TypeScript", "Supabase", "pgvector", "Python", "FastAPI", "RAG", "Voyage", "xAI"],
    imageUrl: askmypdfs,
    link: "https://askmypdfs.vercel.app/",
    featured: true,
    caseStudy: "/work/askmypdfs",
  },
  {
    title: "Vybestamps",
    category: "Digital loyalty",
    description:
      "One app for a customer's loyalty cards. People collect stamps and stay connected with local businesses, on the web and as an installable app.",
    role: "Web and mobile product",
    tags: ["Next.js", "TypeScript", "Firebase", "Expo", "shadcn/ui", "PWA"],
    imageUrl: vybestamps,
    link: "https://vybestamps.com",
    featured: true,
    caseStudy: "/work/vybestamps",
  },
  {
    title: "Stamp Out Spiking",
    category: "Safety app",
    description:
      "A UK mobile app for drink-spiking emergencies. People alert trusted contacts with a precise GPS location so help can reach them.",
    role: "Mobile app",
    tags: ["React Native", "Expo", "TypeScript"],
    imageUrl: stampoutspiking,
    link: "https://stampoutspiking.org/",
    featured: true,
    caseStudy: "/work/stamp-out-spiking",
  },
  {
    title: "Fizno",
    category: "US marketplace",
    description:
      "Full-stack work on a live marketplace. I built the checkout flow and integrated AI features for product discovery, then kept the backend stable in production.",
    role: "Full-stack contract",
    tags: ["React", "Next.js", "TypeScript", "Node.js", "AWS", "Stripe", "AI Assistant"],
    imageUrl: fizno,
    link: "https://fizno.com",
    featured: true,
    caseStudy: "/work/fizno",
  },
  {
    title: "WÖRK",
    category: "Job marketplace",
    description:
      "Front-end web and mobile work for two years. Job seekers browse companies through video, and the app ships on the App Store and Play Store.",
    role: "Front-end · 2 years",
    tags: ["React", "Next.js", "Tailwind", "TypeScript", "Flutter"],
    imageUrl: work,
    link: "https://woerk.app",
    featured: true,
    caseStudy: "/work/woerk",
  },
  {
    title: "KeyBalance",
    category: "Cloud ERP",
    description:
      "Front-end for a cloud ERP that runs on Android, iOS, and the browser from one codebase.",
    role: "Front-end, web and mobile",
    tags: ["Angular", "TypeScript", "PrimeNG", "Ionic Capacitor"],
    imageUrl: keybalance,
    link: "https://keybalance.com",
    featured: true,
    caseStudy: "/work/keybalance",
  },
  {
    title: "ChillWhales",
    category: "NFT collection",
    description:
      "Turned the Figma designs into the interface for an NFT collection on the LUKSO blockchain.",
    role: "Front-end",
    tags: ["React", "Next.js", "Tailwind", "TypeScript"],
    imageUrl: baako,
    link: "https://chillwhales.com",
    featured: false,
  },
  {
    title: "Barabar",
    category: "Bill splitting",
    description:
      "A hobby OCR app. Snap a receipt, detect the items, assign them to people, and share each person's bill.",
    role: "Hobby · Android",
    tags: ["Android", "Java", "OCR"],
    imageUrl: barabar,
    link: "https://play.google.com/store/apps/details?id=com.splitbill.barabar&hl=en",
    featured: false,
  },
  {
    title: "BlueSky Software",
    category: "Security products",
    description:
      "A mobile app used in place of a hardware device by lone workers, healthcare visitors, and others working without close supervision. It runs on existing phones and is simple to deploy.",
    role: "Solo developer",
    tags: ["Android", "Java", "BLE Beacon"],
    imageUrl: bluesky,
    link: "https://blueskytrail.co.uk/",
    featured: false,
  },
  {
    title: "Bored",
    category: "Smartwatch app",
    description:
      "A Zepp OS app for Amazfit watches. It suggests something useful to do when the wearer is bored.",
    role: "Personal project",
    tags: ["Zepp OS", "Amazfit", "Smartwatch"],
    imageUrl: bored,
    link: "https://developer.zepp.com/apps/bored",
    featured: false,
  },
];

export const skillsData = [
  {
    title: "Frontend",
    items: ["TypeScript", "React", "Next.js", "Tailwind", "Angular", "Zustand", "Framer Motion"],
  },
  {
    title: "Mobile",
    items: ["React Native", "Expo", "Flutter", "Dart", "Ionic", "Capacitor"],
  },
  {
    title: "Backend",
    items: ["Node.js", "Express", "Python", "Prisma", "Postgres", "MySQL", "Supabase"],
  },
  {
    title: "AI & Tools",
    items: ["RAG", "LangChain", "LLMs", "OpenAI", "Cursor", "Claude"],
  },
  {
    title: "Infrastructure",
    items: ["AWS", "Docker", "Cloudflare", "Railway", "Render", "Stripe", "Git"],
  },
] as const;

export const servicesData = [
  {
    number: "01",
    title: "Web applications",
    description:
      "Web applications delivered from interface to production, including authentication, payments, and the services behind them.",
  },
  {
    number: "02",
    title: "Mobile applications",
    description:
      "Mobile applications for iOS and Android, or a progressive web app when a store release is not required.",
  },
  {
    number: "03",
    title: "AI features",
    description:
      "AI features built into a product, including document retrieval, language-model integrations, and automation grounded in your data.",
  },
] as const;
