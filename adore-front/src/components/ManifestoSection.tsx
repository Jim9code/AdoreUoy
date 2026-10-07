export default function ManifestoSection() {
  return (
    <section id="manifesto" className="bg-[#201917] text-white py-28 px-6 sm:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column (3 cols) */}
        <div className="lg:col-span-3">
          <span className="text-xs font-semibold tracking-widest uppercase text-[#A8948E]">
            Why AdoreUoy
          </span>
        </div>

        {/* Right Column (9 cols) */}
        <div className="lg:col-span-9 space-y-12">
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.15] text-[#F9F6F0]">
            The words were never the problem.{" "}
            <span className="text-[#CBB5B1]">
              It&apos;s the way we deliver them.
            </span>
          </h2>

          <div className="w-full h-px bg-[#3E322F]" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-[#D8CCC8] text-sm sm:text-base leading-relaxed">
            <p>
              Messages disappear into busy chats. AdoreUoy turns what you feel into a private, intentional experience created for one person.
            </p>
            <p>
              No feed. No performance. Just a beautiful moment between you and someone who matters.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
