import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import askmypdfs from "@/public/askmypdfs.png";
import { BsArrowLeft, BsArrowRight } from "react-icons/bs";

export const metadata: Metadata = {
  title: "AskMyPDFs",
  description:
    "Case study of AskMyPDFs, a production RAG app for asking questions about uploaded PDFs, with page-level citations and per-user isolation.",
  alternates: {
    canonical: "/work/askmypdfs",
  },
};

const facts = [
  { label: "Role", value: "Designed and built the product" },
  { label: "Live", value: "askmypdfs.vercel.app" },
  {
    label: "Stack",
    value: "Next.js, TypeScript, Supabase, pgvector, Python, FastAPI, Voyage, xAI",
  },
];

export default function AskMyPdfsCaseStudy() {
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
          AskMyPDFs
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-gray-700 dark:text-white/75">
          A production RAG app. People upload their own PDFs, ask questions, and
          get answers that cite the page the passage came from.
        </p>

        <Image
          src={askmypdfs}
          alt="AskMyPDFs chat interface"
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
            The chat stays inside the uploaded documents. An answer points back
            to the page it was drawn from, so the reader can check the source
            instead of trusting a fluent guess.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-3xl font-medium">How it is put together</h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 leading-relaxed text-gray-700 dark:text-white/75">
            <li>
              A Next.js app handles upload and the conversation.
            </li>
            <li>
              A FastAPI worker ingests each PDF before it can be searched.
            </li>
            <li>
              Hybrid retrieval runs over Supabase with pgvector. Voyage and xAI
              are part of the model path. Each account only sees its own files.
            </li>
          </ol>
        </section>

        <section className="mt-10">
          <h2 className="text-3xl font-medium">What I was protecting</h2>
          <p className="mt-4 leading-relaxed text-gray-700 dark:text-white/75">
            Grounding and isolation. The product answers from the documents a
            person uploaded, and one user&apos;s library is kept apart from
            everyone else&apos;s.
          </p>
        </section>

        <a
          href="https://askmypdfs.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-flex items-center gap-2 rounded-full bg-gray-900 px-7 py-3 text-white outline-none transition hover:scale-105 hover:bg-gray-950 focus-visible:ring-2 focus-visible:ring-gray-400 dark:bg-white dark:text-gray-950"
        >
          Open the app
          <BsArrowRight />
        </a>
      </article>
    </main>
  );
}
