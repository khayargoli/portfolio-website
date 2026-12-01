"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { FiExternalLink } from "react-icons/fi";
import type { ProjectItem } from "@/lib/data";

type ProjectProps = ProjectItem & {
  priority?: boolean;
};

export default function Project({
  title,
  category,
  description,
  role,
  tags,
  imageUrl,
  link,
  caseStudy,
  priority = false,
}: ProjectProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["0 1", "1.33 1"],
  });
  const scaleProgess = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const opacityProgess = useTransform(scrollYProgress, [0, 1], [0.6, 1]);

  const actions = (
    <>
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1 rounded-full bg-gray-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-gray-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-400 dark:bg-white dark:text-gray-950 dark:hover:bg-white/90"
      >
        View project
        <FiExternalLink aria-hidden />
      </a>
      {caseStudy && (
        <Link
          href={caseStudy}
          className="inline-flex items-center rounded-full border border-black/15 bg-white/90 px-4 py-2 text-sm font-semibold text-gray-900 underline-offset-4 transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-400 dark:border-white/20 dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
        >
          Read the case study
        </Link>
      )}
    </>
  );

  return (
    <motion.div
      ref={ref}
      style={{
        scale: scaleProgess,
        opacity: opacityProgess,
      }}
      className="group mb-3 sm:mb-8 last:mb-0"
    >
      <article className="relative w-full max-w-[42rem] border border-black/5 rounded-lg overflow-hidden bg-gray-100 transition hover:bg-gray-200 sm:min-h-[22rem] focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-gray-400 dark:bg-white/10 dark:text-white dark:hover:bg-white/20">
        <div className="relative overflow-hidden sm:absolute sm:top-8 sm:w-[28.25rem] sm:rounded-t-lg sm:shadow-2xl sm:-right-40 sm:transition sm:group-hover:scale-[1.04] sm:group-hover:-translate-x-3 sm:group-hover:translate-y-3 sm:group-hover:-rotate-2 sm:group-even:group-hover:translate-x-3 sm:group-even:group-hover:translate-y-3 sm:group-even:group-hover:rotate-2 sm:group-even:right-[initial] sm:group-even:-left-40">
          <Image
            src={imageUrl}
            alt={`${title} preview`}
            quality={80}
            priority={priority}
            className="h-56 w-full max-w-full object-cover object-top sm:h-auto sm:w-[28.25rem] sm:max-w-none"
          />
        </div>

        <div className="relative z-10 pt-4 pb-7 px-5 sm:pl-10 sm:pr-2 sm:pt-8 sm:max-w-[50%] flex flex-col sm:min-h-[22rem] sm:group-even:ml-[18rem]">
          <div className="flex flex-col items-start gap-2">
            <h3 className="text-xl font-semibold">{title}</h3>
            <span className="rounded-full border border-blue-200 bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-800 dark:border-blue-300/50 dark:bg-blue-500/30 dark:text-white">
              {category}
            </span>
            <p className="text-xs font-medium uppercase tracking-wide text-gray-500 dark:text-white/50">
              {role}
            </p>
          </div>
          <p className="mt-2 mb-2 leading-relaxed text-gray-700 dark:text-white/70 text-sm">
            {description}
          </p>
          <ul className="flex flex-wrap mt-4 gap-2">
            {tags.map((tag) => (
              <li
                className="bg-black/[0.7] px-3 py-1 text-[0.7rem] uppercase tracking-wider text-white rounded-full dark:text-white/70"
                key={tag}
              >
                {tag}
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-wrap items-center gap-2">{actions}</div>
        </div>

        {/* Enlarged preview on hover/tap; actions stay clickable over the image */}
        <div className="project-image-preview pointer-events-none absolute inset-0 z-20 flex flex-col bg-white/95 p-4 opacity-0 transition duration-500 ease-out dark:bg-gray-950/95">
          <div className="project-image-preview-inner relative min-h-0 flex-1 scale-95 transition duration-500 ease-out">
            <Image
              src={imageUrl}
              alt=""
              fill
              sizes="(max-width: 640px) 100vw, 42rem"
              className="object-contain"
            />
          </div>
          <div className="relative z-30 mt-3 flex flex-wrap items-center justify-center gap-2">
            {actions}
          </div>
        </div>
      </article>
    </motion.div>
  );
}
