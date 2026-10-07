import Link from "next/link";
import { ArrowRight } from "lucide-react";
import AdoreLogoMark from "@/components/AdoreLogoMark";

export default function Footer() {
  return (
    <footer className="bg-[#201917] text-[#F9F6F0] pt-24 pb-12 px-6 sm:px-8">
      <div className="max-w-7xl mx-auto space-y-20">
        {/* Top Callout */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12">
          <div className="space-y-6 max-w-2xl">
            <h2 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-normal leading-[1.05] tracking-tight">
              There is someone <br />
              you&apos;re thinking of.
            </h2>
            <div>
              <Link
                href="#try-it"
                className="group inline-flex items-center gap-2 pb-1 text-sm font-medium border-b border-[#F9F6F0]/40 hover:border-[#F9F6F0] transition-colors"
              >
                <span>Make something for them</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          <div className="space-y-2 text-sm text-[#A89893] lg:text-right">
            <p>Beautiful digital experiences for people you love.</p>
            <a
              href="mailto:hello@adoreuoy.com"
              className="text-[#E5D7D3] hover:underline block"
            >
              hello@adoreuoy.com
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-[#3E322F]" />

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8C7A75]">
          <div className="flex items-center space-x-2 font-bold text-sm text-[#F9F6F0]">
            <AdoreLogoMark size={22} variant="gold" />
            <span>AdoreUoy</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#5B1924]" />
          </div>

          <p className="font-serif italic text-sm text-[#BDB0AC]">
            Made slowly, with feeling.
          </p>

          <p>© 2026 AdoreUoy</p>
        </div>
      </div>
    </footer>
  );
}
