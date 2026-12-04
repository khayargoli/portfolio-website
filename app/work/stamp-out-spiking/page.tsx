import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import stampoutspiking from "@/public/stampoutspiking.jpg";
import { BsArrowLeft, BsArrowRight } from "react-icons/bs";

export const metadata: Metadata = {
  title: "Stamp Out Spiking",
  description:
    "Case study of the Stamp Out Spiking safety app, a UK React Native product for drink-spiking emergencies with trusted-contact alerts and precise GPS location.",
  alternates: {
    canonical: "/work/stamp-out-spiking",
  },
};

const facts = [
  { label: "Role", value: "Mobile app" },
  { label: "Live", value: "stampoutspiking.org" },
  {
    label: "Stack",
    value: "React Native, Expo, TypeScript",
  },
];

export default function StampOutSpikingCaseStudy() {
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
          Stamp Out Spiking
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-gray-700 dark:text-white/75">
          A UK safety app built with the Stamp Out Spiking campaign. In an
          emergency, a person can alert trusted contacts with a precise GPS
          location so help can find them quickly.
        </p>

        <Image
          src={stampoutspiking}
          alt="Stamp Out Spiking campaign visual"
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
            The app sits beside the charity&apos;s wider campaign work. People
            can reach information and resources, report spiking, and use an SOS
            path that shares location with contacts they trust. The goal is
            practical help in the moment, not another brochure.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-3xl font-medium">How it is put together</h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 leading-relaxed text-gray-700 dark:text-white/75">
            <li>
              A React Native app on Expo keeps one codebase for the mobile
              product.
            </li>
            <li>
              TypeScript shapes the screens for information, resources,
              reporting, membership, and the SOS flow.
            </li>
            <li>
              Location is captured at the point of an emergency alert so trusted
              contacts receive a precise place to respond to.
            </li>
          </ol>
        </section>

        <section className="mt-10">
          <h2 className="text-3xl font-medium">What I was protecting</h2>
          <p className="mt-4 leading-relaxed text-gray-700 dark:text-white/75">
            Clarity under stress. When someone needs help, the alert path has to
            be obvious, and the location that goes with it has to be accurate
            enough for contacts to act on.
          </p>
        </section>

        <a
          href="https://stampoutspiking.org/"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-flex items-center gap-2 rounded-full bg-gray-900 px-7 py-3 text-white outline-none transition hover:scale-105 hover:bg-gray-950 focus-visible:ring-2 focus-visible:ring-gray-400 dark:bg-white dark:text-gray-950"
        >
          Visit the campaign
          <BsArrowRight />
        </a>
      </article>
    </main>
  );
}
