import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import work from "@/public/4.png";
import { BsArrowLeft, BsArrowRight } from "react-icons/bs";

export const metadata: Metadata = {
  title: "WÖRK",
  description:
    "Case study of front-end web and mobile work on WÖRK, a Gen Z recruiting app where companies show apprenticeships through short videos and in-app applications.",
  alternates: {
    canonical: "/work/woerk",
  },
};

const facts = [
  { label: "Role", value: "Front-end · 2 years" },
  { label: "Live", value: "woerk.app" },
  {
    label: "Stack",
    value: "React, Next.js, Tailwind, TypeScript, Flutter",
  },
];

export default function WoerkCaseStudy() {
  return (
    <main className="mb-28 flex w-full flex-col items-center px-4">
      <article className="w-full min-w-0 max-w-[46rem]">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm text-gray-600 underline-offset-4 hover:underline dark:text-white/70"
        >
          <BsArrowLeft />
          Back to projects
        </Link>

        <p className="mt-8 text-sm font-medium uppercase tracking-[0.16em] text-gray-500 dark:text-white/50">
          Case study
        </p>
        <h1 className="mt-3 text-4xl font-medium leading-tight sm:text-6xl">
          WÖRK
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-gray-700 dark:text-white/75">
          A Gen Z recruiting product for apprenticeships and dual studies.
          Companies show real work through short videos, and candidates browse,
          match, and apply inside the app.
        </p>

        <Image
          src={work}
          alt="WÖRK app screens for video-based job discovery"
          quality={85}
          priority
          className="mt-8 h-auto w-full max-w-full rounded-xl border border-black/5 shadow-lg"
        />

        <dl className="mt-8 grid gap-4 sm:grid-cols-3">
          {facts.map((fact) => (
            <div
              key={fact.label}
              className="rounded-xl border border-black/5 bg-white/70 p-4 dark:bg-white/10"
            >
              <dt className="text-xs font-medium uppercase tracking-[0.14em] text-gray-500 dark:text-white/50">
                {fact.label}
              </dt>
              <dd className="mt-2 text-sm leading-relaxed">{fact.value}</dd>
            </div>
          ))}
        </dl>

        <section className="mt-12">
          <h2 className="text-3xl font-medium">What it does</h2>
          <p className="mt-4 leading-relaxed text-gray-700 dark:text-white/75">
            Instead of long job posts, young people swipe through short videos
            from apprentices and companies, then apply with a few taps. Matching
            pushes relevant openings forward, and creator tools let trainees
            show what the job actually looks like day to day.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-3xl font-medium">How it is put together</h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 leading-relaxed text-gray-700 dark:text-white/75">
            <li>
              Flutter powers the App Store and Play Store clients, including
              video playback, search, profiles, and application flows.
            </li>
            <li>
              A React and Next.js front end covers the web side of the product
              with TypeScript and Tailwind.
            </li>
            <li>
              Gamification and social patterns keep discovery feeling familiar
              to Gen Z, while company profiles and matching steer people toward
              real openings.
            </li>
          </ol>
        </section>

        <section className="mt-10">
          <h2 className="text-3xl font-medium">What I was protecting</h2>
          <p className="mt-4 leading-relaxed text-gray-700 dark:text-white/75">
            Momentum from video to application. The feed had to feel native and
            fast, and the path from watching a role to submitting an interest
            could not fall apart between screens.
          </p>
        </section>

        <a
          href="https://woerk.app"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-flex items-center gap-2 rounded-full bg-gray-900 px-7 py-3 text-white outline-none transition hover:scale-105 hover:bg-gray-950 focus-visible:ring-2 focus-visible:ring-gray-400 dark:bg-white dark:text-gray-950"
        >
          Open the product
          <BsArrowRight />
        </a>
      </article>
    </main>
  );
}
