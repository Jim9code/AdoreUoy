"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, Volume2, Sparkles } from "lucide-react";

export default function MiniStudio() {
  const [recipient, setRecipient] = useState("Nora");
  const [sender, setSender] = useState("A.");
  const [mood, setMood] = useState<"cream" | "rose" | "bordeaux">("cream");
  const [isPlaying, setIsPlaying] = useState(false);

  const moodStyles = {
    cream: {
      cardBg: "bg-[#FFFFFF]",
      textColor: "text-[#1A1616]",
      subColor: "text-[#6B5E59]",
      accentColor: "text-[#5B1924]",
      divider: "bg-[#5B1924]/30",
      border: "border-[#EDE4D8]",
    },
    rose: {
      cardBg: "bg-[#F3E3E5]",
      textColor: "text-[#2B1B20]",
      subColor: "text-[#755961]",
      accentColor: "text-[#853448]",
      divider: "bg-[#853448]/30",
      border: "border-[#E2C7CD]",
    },
    bordeaux: {
      cardBg: "bg-[#5B1924]",
      textColor: "text-[#FFFFFF]",
      subColor: "text-[#E6CDD2]",
      accentColor: "text-[#F1D6DB]",
      divider: "bg-[#F1D6DB]/40",
      border: "border-[#4A141D]",
    },
  };

  return (
    <section id="try-it" className="py-28 px-6 sm:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
        <span className="text-xs font-semibold tracking-widest uppercase text-[#5B1924]">
          Try It Yourself
        </span>
        <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#1A1616] font-normal leading-tight">
          Begin with a name.
        </h2>
        <p className="text-sm sm:text-base text-[#6B5E59]">
          Your first love letter is only a few thoughtful choices away.
        </p>
      </div>

      {/* Main Studio Interactive Box */}
      <div className="bg-[#FAF6F0] rounded-3xl border border-[#E7DFD4] shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* Left Form Controls (Col 5) */}
        <div className="lg:col-span-5 p-8 sm:p-12 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#E7DFD4] bg-[#FAF7F2]">
          <div className="space-y-8">
            {/* Top metadata */}
            <div className="flex items-center justify-between pb-4 border-b border-[#E7DFD4]">
              <span className="text-xs font-semibold tracking-widest uppercase text-[#8C7D77]">
                Love Letter
              </span>
              <span className="font-serif italic text-sm text-[#8C7D77]">
                Draft
              </span>
            </div>

            {/* Field: Who is this for? */}
            <div className="space-y-2">
              <label className="text-[11px] font-semibold tracking-widest uppercase text-[#8C7D77] block">
                Who is this for?
              </label>
              <input
                type="text"
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                placeholder="Their name..."
                maxLength={30}
                className="w-full bg-transparent border-b border-[#D5C7BB] focus:border-[#5B1924] py-2 font-serif text-2xl text-[#1A1616] placeholder:text-[#B3A498] outline-none transition-colors"
              />
            </div>

            {/* Field: From */}
            <div className="space-y-2">
              <label className="text-[11px] font-semibold tracking-widest uppercase text-[#8C7D77] block">
                From
              </label>
              <input
                type="text"
                value={sender}
                onChange={(e) => setSender(e.target.value)}
                placeholder="Your name or initial..."
                maxLength={30}
                className="w-full bg-transparent border-b border-[#D5C7BB] focus:border-[#5B1924] py-2 font-serif text-2xl text-[#1A1616] placeholder:text-[#B3A498] outline-none transition-colors"
              />
            </div>

            {/* Field: Paper Mood */}
            <div className="space-y-3">
              <label className="text-[11px] font-semibold tracking-widest uppercase text-[#8C7D77] block">
                Paper Mood
              </label>
              <div className="flex items-center space-x-3">
                <button
                  type="button"
                  onClick={() => setMood("cream")}
                  className={`w-8 h-8 rounded-full bg-[#FAF7F2] border-2 transition-transform duration-200 ${
                    mood === "cream"
                      ? "border-[#5B1924] scale-110 shadow-sm"
                      : "border-[#D8CBC2] hover:scale-105"
                  }`}
                  title="Warm Cream"
                />
                <button
                  type="button"
                  onClick={() => setMood("rose")}
                  className={`w-8 h-8 rounded-full bg-[#E8D4D6] border-2 transition-transform duration-200 ${
                    mood === "rose"
                      ? "border-[#5B1924] scale-110 shadow-sm"
                      : "border-[#D8CBC2] hover:scale-105"
                  }`}
                  title="Soft Peony"
                />
                <button
                  type="button"
                  onClick={() => setMood("bordeaux")}
                  className={`w-8 h-8 rounded-full bg-[#5B1924] border-2 transition-transform duration-200 ${
                    mood === "bordeaux"
                      ? "border-[#C5A059] scale-110 shadow-sm"
                      : "border-[#D8CBC2] hover:scale-105"
                  }`}
                  title="Deep Bordeaux"
                />
              </div>
            </div>
          </div>

          <div className="pt-10 space-y-3">
            <button
              type="button"
              className="w-full py-4 px-6 rounded-2xl bg-[#1A1616] text-[#F9F6F0] font-medium text-sm flex items-center justify-center gap-2 hover:bg-[#322826] active:scale-[0.98] transition-all shadow-md group"
            >
              <span>Start creating</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
            <p className="text-center text-xs text-[#8C7D77]">
              No design skills needed.
            </p>
          </div>
        </div>

        {/* Right Live Preview Canvas (Col 7) */}
        <div className="lg:col-span-7 bg-[#E8DDD4] p-8 sm:p-14 relative flex flex-col justify-between overflow-hidden">
          {/* Top Audio Player pill */}
          <div className="flex justify-end">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAF7F2]/80 backdrop-blur-sm border border-[#D8CDC2] text-[11px] font-semibold tracking-wider uppercase text-[#6B5E59] hover:text-[#1A1616] transition-colors shadow-sm"
            >
              {/* Equalizer animation */}
              <div className="flex items-center space-x-0.5 h-3">
                <span
                  className={`w-0.5 bg-[#5B1924] rounded-full transition-all duration-300 ${
                    isPlaying ? "h-3 animate-pulse" : "h-1"
                  }`}
                />
                <span
                  className={`w-0.5 bg-[#5B1924] rounded-full transition-all duration-300 ${
                    isPlaying ? "h-2.5 animate-pulse delay-75" : "h-2"
                  }`}
                />
                <span
                  className={`w-0.5 bg-[#5B1924] rounded-full transition-all duration-300 ${
                    isPlaying ? "h-3.5 animate-pulse delay-150" : "h-1.5"
                  }`}
                />
              </div>
              <Volume2 className="w-3.5 h-3.5 text-[#5B1924]" />
              <span>{isPlaying ? "Playing: Clair de Lune" : "Play our song"}</span>
            </button>
          </div>

          {/* Living Paper Sheet Preview */}
          <div className="my-8 flex justify-center items-center">
            <motion.div
              layout
              transition={{ type: "spring", stiffness: 220, damping: 25 }}
              className={`w-full max-w-md ${moodStyles[mood].cardBg} ${moodStyles[mood].border} rounded-2xl p-8 sm:p-10 shadow-2xl border transform rotate-1 hover:rotate-0 transition-transform duration-300 relative overflow-hidden`}
            >
              {/* Decorative faint sparkle icon */}
              <div className="absolute top-4 right-4 opacity-30">
                <Sparkles className="w-5 h-5 text-[#C5A059]" />
              </div>

              <div className="space-y-6 text-center">
                <span
                  className={`text-xs font-serif italic ${moodStyles[mood].accentColor} tracking-widest block`}
                >
                  For {recipient.trim() || "Someone special"}
                </span>

                <h3
                  className={`font-serif text-2xl sm:text-3xl font-normal leading-snug ${moodStyles[mood].textColor}`}
                >
                  I made this little corner of the internet just for you.
                </h3>

                <div
                  className={`w-10 h-[1.5px] ${moodStyles[mood].divider} mx-auto`}
                />

                <p
                  className={`font-serif italic text-sm sm:text-base ${moodStyles[mood].subColor}`}
                >
                  With all my love, {sender.trim() || "Me"}.
                </p>
              </div>
            </motion.div>
          </div>

          <div className="text-right">
            <span className="text-[11px] font-sans text-[#8C7D77] tracking-wider">
              ✦ Live real-time preview
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
