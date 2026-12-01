"use client";

import React from "react";
import SectionHeading from "./section-heading";
import { servicesData } from "@/lib/data";
import { motion } from "framer-motion";

export default function Services() {
  return (
    <section
      id="services"
      className="mb-28 w-full max-w-[52rem] scroll-mt-28 text-center sm:mb-40"
    >
      <SectionHeading>What I do</SectionHeading>
      <div className="grid gap-4 text-left sm:grid-cols-3">
        {servicesData.map((service, index) => (
          <motion.article
            key={service.title}
            className="rounded-2xl border border-black/5 bg-white/70 p-6 shadow-sm dark:bg-white/10"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.08 }}
          >
            <p className="text-sm tracking-wide text-gray-400 dark:text-white/40">
              {service.number}
            </p>
            <h3 className="mt-3 text-2xl font-medium leading-tight">
              {service.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-gray-700 dark:text-white/70">
              {service.description}
            </p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
