import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import vybestamps from "@/public/vybestamps.png";
import { BsArrowLeft, BsArrowRight } from "react-icons/bs";

export const metadata: Metadata = {
  title: "Vybestamps",
  description:
    "Case study of Vybestamps, a digital loyalty platform that replaces paper stamp cards with a web and mobile product for local businesses and their customers.",
  alternates: {
    canonical: "/work/vybestamps",
  },
};

const facts = [
  { label: "Role", value: "Web and mobile product" },
  { label: "Live", value: "vybestamps.com" },
  {
    label: "Stack",
    value: "Next.js, TypeScript, Firebase, Expo, shadcn/ui, PWA",
  },
];

export default function VybestampsCaseStudy() {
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
          Vybestamps
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-gray-700 dark:text-white/75">
          A digital loyalty platform for local businesses. Staff stamp in
          seconds; customers keep every card on their phone instead of a wallet
          full of paper punch cards.
        </p>

        <Image
          src={vybestamps}
          alt="Vybestamps landing page and digital stamp card"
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
            Merchants run simple stamp programs for cafés, salons, gyms, and
            similar shops. Customers join a card, collect stamps as they buy,
            hit milestones for rewards, and redeem without carrying another
            paper card. A merchant portal sits beside the customer experience
            so staff can stamp and manage programs from the counter.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-3xl font-medium">How it is put together</h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 leading-relaxed text-gray-700 dark:text-white/75">
            <li>
              A Next.js site covers marketing, merchant login, and the
              progressive web app path.
            </li>
            <li>
              An Expo mobile app is where customers keep cards, track progress,
              and redeem rewards.
            </li>
            <li>
              Firebase and TypeScript back the accounts, stamp activity, and
              merchant workflows that keep the counter flow short.
            </li>
          </ol>
        </section>

        <section className="mt-10">
          <h2 className="text-3xl font-medium">What I was protecting</h2>
          <p className="mt-4 leading-relaxed text-gray-700 dark:text-white/75">
            Speed at the counter and clarity for the customer. The stamp action
            had to stay simple enough for busy staff, while progress and rewards
            stayed obvious enough that people would keep coming back.
          </p>
        </section>

        <a
          href="https://vybestamps.com"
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
