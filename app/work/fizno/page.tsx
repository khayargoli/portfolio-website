import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import fizno from "@/public/fizno-ai.jpg";
import { BsArrowLeft, BsArrowRight } from "react-icons/bs";

export const metadata: Metadata = {
  title: "Fizno",
  description:
    "Case study of full-stack contract work on Fizno, a US marketplace covering checkout, Stripe payments, shipping integrations, and AI-assisted seller discovery.",
  alternates: {
    canonical: "/work/fizno",
  },
};

const facts = [
  { label: "Role", value: "Full-stack contract" },
  { label: "Live", value: "fizno.com" },
  {
    label: "Stack",
    value: "React, Next.js, TypeScript, Node.js, AWS, Stripe, AI Assistant",
  },
];

export default function FiznoCaseStudy() {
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
          Fizno
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-gray-700 dark:text-white/75">
          Full-stack work on a live US marketplace. I built the checkout path,
          kept payments and shipping stable in production, and helped wire AI
          into the seller experience.
        </p>

        <Image
          src={fizno}
          alt="Fizno seller dashboard with AI assistant"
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
            Fizno connects buyers and sellers across categories of new and used
            goods, with a seller dashboard for listings, orders, messages, and
            payouts. The product pitches lower marketplace fees, so the
            transaction path has to stay trustworthy end to end.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-3xl font-medium">How it is put together</h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 leading-relaxed text-gray-700 dark:text-white/75">
            <li>
              A Next.js and TypeScript front end covers browsing, checkout, and
              the seller dashboard.
            </li>
            <li>
              Node.js services handle Stripe Connect escrow, seller payouts, tax
              calculations, and carrier APIs for shipping.
            </li>
            <li>
              AWS and S3 support production assets and backend stability, while
              an in-dashboard AI assistant helps sellers with day-to-day tasks.
            </li>
          </ol>
        </section>

        <section className="mt-10">
          <h2 className="text-3xl font-medium">What I was protecting</h2>
          <p className="mt-4 leading-relaxed text-gray-700 dark:text-white/75">
            Money moving correctly. Checkout, escrow, payouts, and shipping
            updates had to stay reliable under live traffic, because a broken
            step in that path costs both the buyer and the seller.
          </p>
        </section>

        <a
          href="https://fizno.com"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-flex items-center gap-2 rounded-full bg-gray-900 px-7 py-3 text-white outline-none transition hover:scale-105 hover:bg-gray-950 focus-visible:ring-2 focus-visible:ring-gray-400 dark:bg-white dark:text-gray-950"
        >
          Open the marketplace
          <BsArrowRight />
        </a>
      </article>
    </main>
  );
}
