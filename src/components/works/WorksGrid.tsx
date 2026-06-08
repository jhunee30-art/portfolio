"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import WorkCard from "./WorkCard";
import { cn, categoryLabel } from "@/lib/utils";
import type { Work, WorkCategory } from "@/types";

type FilterTab = WorkCategory | "all";

interface WorksGridProps {
  works: Work[];
}

const tabs: { value: FilterTab; label: string }[] = [
  { value: "all", label: "All Works" },
  { value: "character-design", label: "Character Design" },
  { value: "illustration", label: "Illustration" },
  { value: "commercial", label: "Commercial" },
];

export default function WorksGrid({ works }: WorksGridProps) {
  const [active, setActive] = useState<FilterTab>("all");

  const filtered =
    active === "all" ? works : works.filter((w) => w.category === active);

  return (
    <div>
      {/* Filter tabs */}
      <div className="flex flex-wrap gap-2 md:gap-6 mb-12 md:mb-16">
        {tabs.map((tab) => (
          <button
            key={tab.value}
            onClick={() => setActive(tab.value)}
            className={cn(
              "label-sm transition-all duration-300 relative pb-1",
              active === tab.value
                ? "text-ink-dark"
                : "text-ink-light hover:text-ink"
            )}
          >
            {tab.label}
            {active === tab.value && (
              <motion.span
                layoutId="filter-underline"
                className="absolute bottom-0 left-0 right-0 h-px bg-accent"
              />
            )}
          </button>
        ))}
      </div>

      {/* Count */}
      <p className="label-sm text-ink-light mb-8">
        {filtered.length} {filtered.length === 1 ? "work" : "works"}
        {active !== "all" && ` · ${categoryLabel[active]}`}
      </p>

      {/* Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12 md:gap-x-8 md:gap-y-16"
        >
          {filtered.map((work, i) => (
            <WorkCard key={work.id} work={work} index={i} />
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
