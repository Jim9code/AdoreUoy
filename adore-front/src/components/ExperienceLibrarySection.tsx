"use client";

import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

const experiences = [
  {
    number: "01",
    title: "Love letters",
    subtitle: "Words that unfold slowly.",
    active: true,
  },
  {
    number: "02",
    title: "Open when",
    subtitle: "Something for every feeling.",
    active: false,
  },
  {
    number: "03",
    title: "Our story",
    subtitle: "Your memories, beautifully told.",
    active: false,
  },
  {
    number: "04",
    title: "Ask them",
    subtitle: "Make the question unforgettable.",
    active: false,
  },
];

export default function ExperienceLibrarySection() {
  return (
    <section id="experiences" className="py-28 px-6 sm:px-8 max-w-7xl mx-auto">
      {/* Top Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-20">
        <div>
          <span className="text-xs font-semibold tracking-widest uppercase text-[#5B1924]">
            The Experience Library
          </span>
          <h2 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-6xl text-[#1A1616] font-normal leading-tight">
            For all the things <br />
            you want to say.
          </h2>
        </div>

        <p className="max-w-md text-sm sm:text-base text-[#6B5E59] leading-relaxed">
          Begin with a love letter. Soon, every kind of affection will have its own way to unfold.
        </p>
      </div>

      {/* Rows */}
      <div className="border-t border-[#E8DFD5]">
        {experiences.map((exp) => (
          <motion.div
            key={exp.number}
            whileHover={{ x: 6 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="group py-8 sm:py-10 border-b border-[#E8DFD5] flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer transition-colors"
          >
            {/* Number + Title */}
            <div className="flex items-baseline space-x-6 sm:space-x-12">
              <span className="text-xs font-medium tracking-widest text-[#5B1924]">
                {exp.number}
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl text-[#1A1616] group-hover:text-[#5B1924] transition-colors duration-200">
                {exp.title}
              </h3>
            </div>

            {/* Subtitle & Indicator */}
            <div className="flex items-center justify-between md:justify-end md:space-x-8 pl-12 md:pl-0">
              <span className="text-sm text-[#6B5E59] group-hover:text-[#1A1616] transition-colors">
                {exp.subtitle}
              </span>
              <ArrowUpRight className="w-5 h-5 text-[#B3A498] group-hover:text-[#5B1924] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200" />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Footer note */}
      <div className="mt-8 text-right">
        <span className="text-[11px] font-semibold tracking-widest uppercase text-[#8C7D77]">
          More moments are coming
        </span>
      </div>
    </section>
  );
}
