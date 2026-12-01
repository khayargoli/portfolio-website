import React from "react";
import { profile } from "@/lib/profile";

const links = [
  { name: "Upwork", href: profile.upwork },
  { name: "LinkedIn", href: profile.linkedin },
  { name: "GitHub", href: profile.github },
];

export default function Footer() {
  return (
    <footer className="mb-10 px-4 text-center text-gray-500">
      <p className="text-lg text-gray-700 dark:text-white/80">
        {profile.name}
      </p>
      <p className="mt-1 text-sm">Web, mobile, and AI products.</p>
      <nav className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm" aria-label="Footer">
        {links.map((link) => (
          <a
            key={link.name}
            className="underline underline-offset-4 hover:text-gray-950 dark:hover:text-white"
            href={link.href}
            {...(link.href.startsWith("http")
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
          >
            {link.name}
          </a>
        ))}
      </nav>
      <small className="mt-4 block text-xs">
        &copy; 2026 {profile.name}. Built with Next.js,
        TypeScript, and Tailwind.
      </small>
    </footer>
  );
}
