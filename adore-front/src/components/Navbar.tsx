"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import AdoreLogoMark from "@/components/AdoreLogoMark";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-[#F9F6F0]/85 border-b border-[#E8DFD5]/60 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="group flex items-center space-x-2.5">
          <AdoreLogoMark size={28} variant="bordeaux" priority />
          <div className="flex items-center space-x-0.5">
            <span className="font-sans text-2xl font-bold tracking-tight text-[#1A1616]">
              AdoreUoy
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#5B1924] ml-0.5 group-hover:scale-125 transition-transform duration-300" />
          </div>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center space-x-10 text-sm font-medium text-[#6B5E59]">
          <Link
            href="#experiences"
            className="hover:text-[#1A1616] transition-colors duration-200"
          >
            Experiences
          </Link>
          <Link
            href="#how-it-works"
            className="hover:text-[#1A1616] transition-colors duration-200"
          >
            How it works
          </Link>
          <Link
            href="#manifesto"
            className="hover:text-[#1A1616] transition-colors duration-200"
          >
            Our story
          </Link>
        </nav>

        {/* Action Button */}
        <div className="flex items-center space-x-4">
          <Link
            href="#try-it"
            className="group relative inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1A1616] text-[#F9F6F0] text-sm font-medium transition-all duration-300 hover:bg-[#322826] hover:shadow-lg active:scale-95"
          >
            <span>Create a moment</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#F9F6F0]/80 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </header>
  );
}
