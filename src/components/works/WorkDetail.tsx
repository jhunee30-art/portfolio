"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Work } from "@/types";
import { getWorkById } from "@/data/works";

interface WorkDetailProps {
  work: Work;
}

export default function WorkDetail({ work }: WorkDetailProps) {
  const router = useRouter();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Back button */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-10 pb-6">
        <button
          onClick={() => router.back()}
          className="label-sm text-ink-light hover:text-accent transition-colors duration-300 flex items-center gap-2"
        >
          <span>←</span> Back to Works
        </button>
      </div>

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] xl:grid-cols-[1fr_440px] gap-12 xl:gap-20">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
            className="bg-ivory-200 relative overflow-hidden"
            style={{ aspectRatio: "3/4" }}
          >
            <Image
              src={work.fullImage}
              alt={work.title}
              fill
              className="object-contain"
              sizes="(max-width: 1024px) 100vw, 60vw"
              priority
            />
          </motion.div>

          {/* Info panel */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.25, 0.1, 0.25, 1] }}
            className="flex flex-col justify-start pt-2 lg:pt-8 sticky top-24 self-start"
          >
            {/* Meta */}
            <p className="label-sm text-accent mb-4">{work.subcategory}</p>

            <h1 className="font-display text-3xl md:text-4xl font-light text-ink-dark leading-tight mb-6">
              {work.title}
            </h1>

            <div className="divider-accent mb-8" />

            {/* Description */}
            <div className="space-y-6 mb-10">
              <div>
                <p className="label-sm text-ink-light mb-2">Description</p>
                <p className="text-sm font-body text-ink leading-relaxed">
                  {work.description}
                </p>
              </div>

              <div>
                <p className="label-sm text-ink-light mb-2">Work Intent</p>
                <p className="text-sm font-body text-ink leading-relaxed">
                  {work.intent}
                </p>
              </div>
            </div>

            {/* Metadata grid */}
            <div className="border-t border-ivory-300 pt-6 grid grid-cols-2 gap-x-6 gap-y-5">
              <div>
                <p className="label-sm text-ink-light mb-1">Year</p>
                <p className="font-display text-lg font-light text-ink-dark">
                  {work.year}
                </p>
              </div>
              <div>
                <p className="label-sm text-ink-light mb-1">Category</p>
                <p className="font-body text-sm text-ink">{work.subcategory}</p>
              </div>
              <div className="col-span-2">
                <p className="label-sm text-ink-light mb-2">Tools</p>
                <div className="flex flex-wrap gap-2">
                  {work.tools.map((tool) => (
                    <span
                      key={tool}
                      className="font-mono text-xs text-ink-light border border-ivory-300 px-2.5 py-1"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
              {work.tags.length > 0 && (
                <div className="col-span-2">
                  <p className="label-sm text-ink-light mb-2">Tags</p>
                  <div className="flex flex-wrap gap-1.5">
                    {work.tags.map((tag) => (
                      <span key={tag} className="label-sm text-ink-light">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Contact CTA */}
            <div className="mt-10 pt-8 border-t border-ivory-300">
              <p className="label-sm text-ink-light mb-4">
                Similar work in mind?
              </p>
              <Link
                href="/contact"
                className="inline-block label-sm text-ink-dark border border-ink-dark px-6 py-3 hover:bg-ink-dark hover:text-ivory-50 transition-all duration-300"
              >
                Get in Touch
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
