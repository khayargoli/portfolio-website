"use client";

import React from "react";
import SectionHeading from "./section-heading";
import { motion } from "framer-motion";
import { useSectionInView } from "@/lib/hooks";

export default function About() {
  const { ref } = useSectionInView("About");

  return (
    <motion.section
      ref={ref}
      className="mb-28 w-full max-w-[45rem] text-center leading-8 sm:mb-40 scroll-mt-28"
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.175 }}
      id="about"
    >
      <SectionHeading>About me</SectionHeading>

      <p className="mb-3 font-light">
        As a freelance software engineer, I specialize in building{" "}
        <span className="font-medium">
          Web and Mobile applications, as well as AI-powered solutions.
        </span>{" "}
        I like working with modern frameworks and technologies to build fast,
        responsive, and engaging web and mobile apps. My expertise also extends to
        <span className="font-medium">{" "}AI engineering</span>, including <span className="font-medium">Large Language Models (LLMs)</span>, <span className="font-medium">Retrieval-Augmented Generation (RAG)</span>, <span className="font-medium">prompt engineering</span>, and <span className="font-medium">AI API integrations</span>.
        I build intelligent applications that leverage AI to automate workflows, enhance user experiences, and solve real-world business challenges.
      </p>

      <p className="mb-3 font-light">
        Whether it&apos;s creating pixel-perfect UIs, optimizing performance,
        integrating AI-powered features, or solving tricky challenges, I&apos;m
        always up for it! My favorite part of programming is the problem-solving
        aspect. I love the feeling of finally figuring out a solution to a
        problem.
      </p>

      <p className="mb-3">
        My core stack is{" "}
        <span className="font-medium">
          Next.js/react, react-native (mobile apps), TypeScript, Node.js/Express, and MySQL/Postgres
        </span>
        , along with experience in{" "}
        <span className="font-medium">
          Python and AI technologies such as LangChain, LLMs, RAG, and more.
        </span>
      </p>

      <p className="font-light">
        <span className="italic">When I&apos;m not coding</span>, you&apos;ll probably
        find me exploring new tech trends, experimenting with side projects,
        or enjoying a good cup of coffee.
      </p>

      <p className="mt-3 font-light">
        Let&apos;s build something{" "}
        <span className="font-medium">amazing together!</span>
      </p>
    </motion.section>
  );
}
