import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import keybalance from "@/public/3.png";
import { BsArrowLeft, BsArrowRight } from "react-icons/bs";

export const metadata: Metadata = {
  title: "KeyBalance",
  description:
    "Case study of front-end web and mobile work on KeyBalance, a Danish cloud ERP that runs on Android, iOS, and the browser from one Angular and Ionic Capacitor codebase.",
  alternates: {
    canonical: "/work/keybalance",
  },
};

const facts = [
  { label: "Role", value: "Front-end, web and mobile" },
  { label: "Live", value: "keybalance.com" },
  {
    label: "Stack",
    value: "Angular, TypeScript, PrimeNG, Ionic Capacitor",
  },
];

export default function KeyBalanceCaseStudy() {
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
          KeyBalance
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-gray-700 dark:text-white/75">
          Front-end for a Danish cloud ERP. Field staff get the same connected
          data on phone, tablet, or browser, trimmed to the modules their role
          actually needs.
        </p>

        <Image
          src={keybalance}
          alt="KeyBalance mobile ERP module grid"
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
            KeyBalance brings finance, sales, purchasing, inventory, production,
            projects, and service into one system. The mobile path lets people
            register time, materials, photos, and customer work where the job
            happens, instead of typing everything later at a desk.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-3xl font-medium">How it is put together</h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 leading-relaxed text-gray-700 dark:text-white/75">
            <li>
              Angular and TypeScript drive the web interface, with PrimeNG for
              denser business UI patterns.
            </li>
            <li>
              Ionic Capacitor wraps the same product for Android and iOS so
              phone and tablet users stay on one codebase with the browser.
            </li>
            <li>
              Role-based modules decide what each person sees, from CRM and work
              cards to warehouse scanning and HR approvals.
            </li>
          </ol>
        </section>

        <section className="mt-10">
          <h2 className="text-3xl font-medium">What I was protecting</h2>
          <p className="mt-4 leading-relaxed text-gray-700 dark:text-white/75">
            One source of truth across devices. A technician on site and an
            office user at a desk needed the same data, without forcing every
            role through a desktop-sized interface.
          </p>
        </section>

        <a
          href="https://keybalance.com"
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
