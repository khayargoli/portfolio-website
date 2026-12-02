"use client";

import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { BsArrowRight, BsLinkedin } from "react-icons/bs";
import { FaGithubSquare } from "react-icons/fa";
import { useSectionInView } from "@/lib/hooks";
import { useActiveSectionContext } from "@/context/active-section-context";
import { BiLogoUpwork } from "react-icons/bi";
import { profile } from "@/lib/profile";

const iconLinkClass =
  "bg-white p-4 text-gray-700 flex items-center text-[1.35rem] rounded-full outline-none focus-visible:ring-2 focus-visible:ring-gray-400 hover:scale-110 hover:text-gray-950 active:scale-105 transition borderBlack dark:bg-white/10 dark:text-white/80";

export default function Intro() {
  const { ref } = useSectionInView("Home", 0.5);
  const { setActiveSection, setTimeOfLastClick } = useActiveSectionContext();

  return (
    <section
      ref={ref}
      id="home"
      className="mb-28 w-full max-w-[44rem] text-center sm:mb-0 scroll-mt-[100rem]"
    >
      <div className="flex items-center justify-center">
        <div className="relative">
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              type: "tween",
              duration: 0.2,
            }}
            className="h-36 w-36 overflow-hidden rounded-full border-[0.35rem] border-gray-100 bg-transparent"
          >
            <Image
              src="/pp6.png"
              alt="Biswas Khayargoli"
              width={288}
              height={288}
              quality={80}
              priority
              sizes="144px"
              className="h-full w-full object-cover"
            />
          </motion.div>

          <motion.span
            className="absolute bottom-0 right-2 text-4xl"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              type: "spring",
              stiffness: 125,
              delay: 0.1,
              duration: 0.7,
            }}
            aria-hidden
          >
            👋
          </motion.span>
        </div>
      </div>

      <motion.h1
        className="mb-6 mt-6 w-full px-4 text-[1.85rem] font-medium leading-[1.15] text-balance sm:text-[3.15rem]"
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <span className="mb-5 block font-nanum-gothic-coding text-2xl font-bold tracking-tight text-gray-950 dark:text-white sm:text-3xl">
          Hello, I&apos;m Biswas.
        </span>
        I ship web apps, mobile apps, and AI features that hold up in production.
      </motion.h1>

      <motion.p
        className="mb-8 inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/70 px-4 py-1.5 text-sm text-gray-700 dark:bg-white/10 dark:text-white/80"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
      >
        <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden />
        {profile.availability}
      </motion.p>

      <motion.div
        className="flex flex-col items-center justify-center gap-3 px-4 text-lg font-medium"
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          delay: 0.1,
        }}
      >
        <Link
          href="#contact"
          className="group bg-gray-900 text-white px-7 py-3 flex items-center gap-2 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-gray-400 focus-visible:ring-offset-2 hover:scale-105 hover:bg-gray-950 active:scale-100 transition dark:bg-white dark:text-gray-950"
          onClick={() => {
            setActiveSection("Contact");
            setTimeOfLastClick(Date.now());
          }}
        >
          Contact me
          <BsArrowRight className="opacity-70 group-hover:translate-x-1 transition" />
        </Link>

        <div className="flex items-center gap-2">
          <a
            className={iconLinkClass}
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Biswas on LinkedIn"
          >
            <BsLinkedin />
          </a>

          <a
            className={iconLinkClass}
            href={profile.upwork}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Biswas on Upwork"
          >
            <BiLogoUpwork />
          </a>

          <a
            className={iconLinkClass}
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Biswas on GitHub"
          >
            <FaGithubSquare />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
