export default function HowItWorksSection() {
  const steps = [
    {
      num: "01",
      title: "Choose your moment",
      desc: "Start with an experience designed to carry what you feel.",
    },
    {
      num: "02",
      title: "Make it theirs",
      desc: "Add the words, music, photographs, and details only they would know.",
    },
    {
      num: "03",
      title: "Send the link",
      desc: "Share one private link. They tap, and the moment begins.",
    },
  ];

  return (
    <section id="how-it-works" className="py-28 px-6 sm:px-8 max-w-7xl mx-auto border-t border-[#E8DFD5]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <span className="text-xs font-semibold tracking-widest uppercase text-[#5B1924]">
            Simple by design
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#1A1616] font-normal leading-tight">
            Made by you. <br />
            <span className="italic text-[#5B1924]">Felt by them.</span>
          </h2>
        </div>

        {/* Right Column (7 cols) */}
        <div className="lg:col-span-7 divide-y divide-[#E8DFD5] border-t border-b border-[#E8DFD5]">
          {steps.map((step) => (
            <div key={step.num} className="py-8 sm:py-10 grid grid-cols-1 sm:grid-cols-12 gap-4 items-baseline">
              <span className="sm:col-span-2 text-xs font-medium tracking-widest text-[#5B1924]">
                {step.num}
              </span>
              <div className="sm:col-span-10 space-y-2">
                <h3 className="font-serif text-2xl sm:text-3xl text-[#1A1616] font-normal">
                  {step.title}
                </h3>
                <p className="text-sm text-[#6B5E59] leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
