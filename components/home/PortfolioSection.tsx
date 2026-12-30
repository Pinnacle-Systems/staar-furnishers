"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { PROJECTS, type ProjectCategory } from "@/lib/data";
import { cn } from "@/lib/utils";

const FILTERS = ["All", "Home", "Office", "Commercial"] as const;
type Filter = (typeof FILTERS)[number];

export default function PortfolioSection() {
  const [filter, setFilter] = useState<Filter>("All");
  const reduce = useReducedMotion();

  const visible =
    filter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === (filter as ProjectCategory));

  return (
    <section id="work" className="bg-ivory">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
        <SectionHeading
          eyebrow="Portfolio"
          title="Designed for Real Spaces"
          description="A selection of sample projects showing the kind of spaces we design for. These are illustrative examples — we'll happily share real project photos during your consultation."
        />

        {/* Category filters */}
        <div
          className="mb-10 flex flex-wrap justify-center gap-2"
          role="group"
          aria-label="Filter projects by category"
        >
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className={cn(
                "px-5 py-2.5 text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-oak",
                filter === f
                  ? "bg-charcoal text-ivory"
                  : "border border-charcoal/20 text-charcoal/70 hover:border-charcoal hover:text-charcoal"
              )}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Gallery */}
        <motion.div layout className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 20 }}
                animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.35 }}
                className="group bg-white shadow-soft"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                  />
                  <span className="absolute left-4 top-4 bg-ivory/90 px-3 py-1 text-xs font-medium uppercase tracking-wider text-charcoal">
                    {project.category}
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-serif text-2xl font-semibold text-charcoal">
                      {project.title}
                    </h3>
                    <span className="shrink-0 text-xs uppercase tracking-wider text-bronze">
                      {project.style}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-stone">
                    {project.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
