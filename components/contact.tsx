"use client";

import React from "react";
import SectionHeading from "./section-heading";
import { motion } from "framer-motion";
import { useSectionInView } from "@/lib/hooks";
import { BiLogoUpwork } from "react-icons/bi";
import { BsLinkedin } from "react-icons/bs";
import { profile } from "@/lib/profile";

const secondaryClass =
  "bg-white px-6 py-3 flex items-center gap-2 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-gray-400 hover:scale-105 active:scale-100 transition borderBlack dark:bg-white/10";

export default function Contact() {
  const { ref } = useSectionInView("Contact");

  return (
    <motion.section
      id="contact"
      ref={ref}
      className="mb-20 sm:mb-28 w-[min(100%,38rem)] text-center scroll-mt-28"
      initial={{
        opacity: 0,
      }}
      whileInView={{
        opacity: 1,
      }}
      transition={{
        duration: 1,
      }}
      viewport={{
        once: true,
      }}
    >
      <SectionHeading>Let&apos;s work together!</SectionHeading>

      <p className="text-gray-700 -mt-2 mb-2 text-lg dark:text-white/80">
        For project inquiries, please contact me directly via <b>Upwork</b>. I
        handle all client work through the platform to keep things streamlined
        and professional.
      </p>

      <div className="mt-8 flex flex-col items-center gap-3">
        <a
          className="bg-[#14a800] text-white px-7 py-3 flex items-center gap-2 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-[#14a800] focus-visible:ring-offset-2 hover:scale-105 hover:bg-[#108a00] active:scale-100 transition"
          href={profile.upwork}
          target="_blank"
          rel="noopener noreferrer"
        >
          <BiLogoUpwork className="text-xl" />
          Message me on Upwork
        </a>

        <a
          className={secondaryClass}
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
        >
          <BsLinkedin />
          LinkedIn
        </a>
      </div>
    </motion.section>
  );
}
