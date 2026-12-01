"use client";

import React from "react";
import SectionHeading from "./section-heading";
import { projectsData } from "@/lib/data";
import Project from "./project";
import { useSectionInView } from "@/lib/hooks";

export default function Projects() {
  const { ref } = useSectionInView("Projects", 0.1);
  const featured = projectsData.filter((project) => project.featured);
  const earlier = projectsData.filter((project) => !project.featured);

  return (
    <section ref={ref} id="projects" className="mb-28 w-full max-w-[42rem] scroll-mt-28">
      <SectionHeading>My projects</SectionHeading>
      <div>
        {featured.map((project, index) => (
          <Project key={project.title} {...project} priority={index === 0} />
        ))}
      </div>

      <h3 className="mb-8 mt-20 text-center text-2xl">Earlier work</h3>
      <div>
        {earlier.map((project) => (
          <Project key={project.title} {...project} />
        ))}
      </div>
    </section>
  );
}
