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
        <Image
          src={imageUrl}
          alt={`${title} preview`}
          quality={80}
          priority={priority}
          className="relative h-56 w-full max-w-full object-cover object-top sm:absolute sm:top-8 sm:h-auto sm:w-[28.25rem] sm:max-w-none sm:rounded-t-lg sm:shadow-2xl sm:-right-40 transition sm:group-hover:scale-[1.04] sm:group-hover:-translate-x-3 sm:group-hover:translate-y-3 sm:group-hover:-rotate-2 sm:group-even:group-hover:translate-x-3 sm:group-even:group-hover:translate-y-3 sm:group-even:group-hover:rotate-2 sm:group-even:right-[initial] sm:group-even:-left-40"
        />

        <div className="pt-4 pb-7 px-5 sm:pl-10 sm:pr-2 sm:pt-8 sm:max-w-[50%] flex flex-col sm:min-h-[22rem] sm:group-even:ml-[18rem]">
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
          <p className="mt-4 inline-flex items-center gap-1 text-sm font-medium">
            View project
            <FiExternalLink aria-hidden />
          </p>
          {caseStudy && (
            <Link
              href={caseStudy}
              className="relative z-20 mt-1 inline-flex w-fit py-1 text-sm font-semibold underline underline-offset-4 pointer-events-auto"
            >
              Read the case study
            </Link>
          )}
        </div>

        <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center bg-white/95 p-4 opacity-0 transition duration-500 ease-out group-hover:opacity-100 group-focus-within:opacity-100 dark:bg-gray-950/95">
          <div className="relative h-full w-full scale-95 transition duration-500 ease-out group-hover:scale-100 group-focus-within:scale-100">
            <Image
              src={imageUrl}
              alt=""
              fill
              sizes="(max-width: 640px) 100vw, 42rem"
              className="object-contain"
            />
          </div>
        </div>

        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${title}`}
          className="absolute inset-0 z-10"
        />
      </article>
    </motion.div>
  );
}
