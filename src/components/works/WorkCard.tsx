"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import type { Work } from "@/types";

interface WorkCardProps {
  work: Work;
  index?: number;
  priority?: boolean;
}

export default function WorkCard({ work, index = 0, priority = false }: WorkCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.08, ease: [0.25, 0.1, 0.25, 1] }}
    >
      <Link href={`/works/${work.id}`} className="block group">
        {/* Image container */}
        <div className="img-zoom relative bg-ivory-200 overflow-hidden" style={{ aspectRatio: "4/5" }}>
          <Image
            src={work.thumbnail}
            alt={work.title}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            priority={priority}
          />
          {/* Hover overlay */}
          <div className="absolute inset-0 bg-ink-dark/0 group-hover:bg-ink-dark/20 transition-all duration-500 flex items-end">
            <div className="w-full p-5 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400">
              <span className="inline-block bg-ivory-50/95 text-ink-dark label-sm px-3 py-1.5">
                View Work
              </span>
            </div>
          </div>
        </div>

        {/* Info */}
        <div className="mt-4 space-y-1">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-lg font-light text-ink-dark leading-tight group-hover:text-accent transition-colors duration-300 truncate">
              {work.title}
            </h3>
            <span className="label-sm shrink-0 text-ink-light">{work.year}</span>
          </div>
          <p className="label-sm text-ink-light">{work.subcategory}</p>
        </div>
      </Link>
    </motion.article>
  );
}
