"use client";

import { motion } from "motion/react";

export default function FlowerHugSection() {
  return (
    <section className="py-28 px-6 sm:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
        <div>
          <span className="text-xs font-semibold tracking-widest uppercase text-[#5B1924]">
            The Experience Library
          </span>
          <h2 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-6xl text-[#1A1616] font-normal leading-tight">
            More than letters. <br />
            <span className="italic text-[#5B1924]">A shape for every feeling.</span>
          </h2>
        </div>

        <p className="max-w-md text-sm sm:text-base text-[#6B5E59] leading-relaxed">
          Some feelings want to bloom. Some want to hold someone close. AdoreUoy gives each one a beautiful way to arrive.
        </p>
      </div>

      {/* Grid Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Card 1: Digital Flowers */}
        <motion.div
          whileHover={{ y: -6 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className="group relative bg-[#F7F3EC] rounded-3xl p-8 sm:p-12 border border-[#E7DFD4] shadow-sm overflow-hidden flex flex-col justify-between min-h-[480px]"
        >
          {/* Top Metadata */}
          <div className="flex items-center justify-between text-xs font-semibold tracking-widest uppercase text-[#8C7D77]">
            <span>01 / Digital Flowers</span>
            <span className="px-3 py-1 rounded-full bg-[#EBE3D7] text-[#6B5E59] text-[10px]">
              Coming soon
            </span>
          </div>

          {/* Minimalist Line Flower Illustration */}
          <div className="my-8 flex justify-end">
            <svg
              className="w-48 h-48 sm:w-60 sm:h-60 text-[#3A302D] group-hover:scale-105 transition-transform duration-500"
              viewBox="0 0 200 200"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {/* Stem */}
              <path d="M100 170 V90 L95 170" />
              <path d="M95 170 H115" />

              {/* Left Leaf */}
              <path d="M98 120 C70 110 65 95 65 95 C65 95 85 92 100 115" />

              {/* Right Leaf */}
              <path d="M100 105 C125 95 140 102 140 102 C140 102 125 118 99 110" />

              {/* Flower Petals */}
              <path d="M100 90 C85 65 95 45 100 45 C105 45 115 65 100 90 Z" />
              <path d="M100 90 C75 80 70 65 78 60 C86 55 98 75 100 90 Z" />
              <path d="M100 90 C125 80 130 65 122 60 C114 55 102 75 100 90 Z" />

              {/* Center Dot */}
              <circle cx="100" cy="85" r="4" fill="currentColor" />
            </svg>
          </div>

          {/* Content */}
          <div className="space-y-4">
            <span className="text-[11px] font-semibold tracking-widest uppercase text-[#8C7D77]">
              Send something that keeps blooming
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl text-[#1A1616] font-normal leading-tight">
              A bouquet made <br /> of little meanings.
            </h3>
            <p className="text-sm text-[#6B5E59] leading-relaxed max-w-sm">
              Choose their flowers and hide a personal note inside each bloom. They open one by one, revealing everything you wanted to say.
            </p>
          </div>
        </motion.div>

        {/* Card 2: Send a Hug */}
        <motion.div
          whileHover={{ y: -6 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className="group relative bg-[#5A2D35] text-white rounded-3xl p-8 sm:p-12 shadow-md overflow-hidden flex flex-col justify-between min-h-[480px]"
        >
          {/* Top Metadata */}
          <div className="flex items-center justify-between text-xs font-semibold tracking-widest uppercase text-[#E3CBD0]">
            <span>02 / Send a Hug</span>
            <span className="px-3 py-1 rounded-full bg-[#461F26] text-[#F3E2E6] text-[10px]">
              Coming soon
            </span>
          </div>

          {/* Minimalist Line Hug Illustration */}
          <div className="my-8 flex justify-end">
            <svg
              className="w-48 h-48 sm:w-60 sm:h-60 text-[#F5E6E9] group-hover:scale-105 transition-transform duration-500"
              viewBox="0 0 200 200"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {/* Person 1 Head */}
              <circle cx="85" cy="70" r="18" />

              {/* Person 2 Head */}
              <circle cx="120" cy="70" r="18" />

              {/* Glowing Heart between heads */}
              <path
                d="M102.5 58 C102.5 53 107 48 112 51 C117 54 117 62 102.5 72 C88 62 88 54 93 51 C98 48 102.5 53 102.5 58 Z"
                fill="#C58591"
                stroke="none"
                opacity="0.85"
              />

              {/* Embracing Arms & Bodies */}
              <path d="M68 115 C75 95 105 95 110 115 C115 135 125 145 142 120" />
              <path d="M137 115 C130 95 100 95 95 115 C90 135 80 145 63 120" />
              <path d="M72 150 C85 130 120 130 133 150" />
            </svg>
          </div>

          {/* Content */}
          <div className="space-y-4">
            <span className="text-[11px] font-semibold tracking-widest uppercase text-[#E3CBD0]">
              For when you can't be there
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl text-white font-normal leading-tight">
              A little warmth, <br /> sent across the distance.
            </h3>
            <p className="text-sm text-[#E3CBD0]/90 leading-relaxed max-w-sm">
              A soft, sound-led experience that says “I wish I could hold you right now” without needing many words.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
