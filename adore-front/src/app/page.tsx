"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import LivingBackgroundWorld from "@/components/LivingBackgroundWorld";
import HeroStationeryCard from "@/components/HeroStationeryCard";
import AdoreLogoMark from "@/components/AdoreLogoMark";
import MemoryTrioCarousel from "@/components/MemoryTrioCarousel";

function ArrowIcon({ direction = "right" }: { direction?: "right" | "down" }) {
  return (
    <svg
      aria-hidden="true"
      className={direction === "down" ? "rotate-90" : ""}
      fill="none"
      height="16"
      viewBox="0 0 16 16"
      width="16"
    >
      <path d="M2.5 8h10.5M9 4l4 4-4 4" stroke="currentColor" strokeLinecap="round" />
    </svg>
  );
}

function HeartIcon({ filled = false }: { filled?: boolean }) {
  return (
    <svg aria-hidden="true" fill={filled ? "currentColor" : "none"} height="16" viewBox="0 0 20 20" width="16">
      <path
        d="M10 17.1S2.8 13.1 2.8 7.45A3.82 3.82 0 0 1 10 5.67a3.82 3.82 0 0 1 7.2 1.78C17.2 13.1 10 17.1 10 17.1Z"
        stroke="currentColor"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PlayIcon({ paused }: { paused: boolean }) {
  return (
    <svg aria-hidden="true" fill="currentColor" height="13" viewBox="0 0 14 14" width="13">
      {paused ? <path d="M3 2h3v10H3zM8 2h3v10H8z" /> : <path d="m3 2 9 5-9 5V2Z" />}
    </svg>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg aria-hidden="true" fill="none" height="22" viewBox="0 0 24 24" width="22">
      {open ? (
        <path d="m5 5 14 14M19 5 5 19" stroke="currentColor" strokeLinecap="round" />
      ) : (
        <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeLinecap="round" />
      )}
    </svg>
  );
}

function DoodleHeart({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 70 64">
      <path
        d="M35 58S7 42 7 21C7 4 29 2 35 17 41 2 63 4 63 21c0 21-28 37-28 37Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M13 19c2-7 8-10 14-8" stroke="currentColor" strokeLinecap="round" opacity=".45" />
    </svg>
  );
}

const moments = [
  { number: "03", label: "Open when", detail: "A collection of messages for the moments they need you." },
  { number: "04", label: "Our story", detail: "Turn your favorite memories into an interactive timeline." },
  { number: "05", label: "Ask them", detail: "Build anticipation around a question that matters." },
  { number: "06", label: "Birthday surprise", detail: "Photos, music, and wishes gathered into one joyful reveal." },
  { number: "07", label: "Reasons I love you", detail: "Let them discover every little reason, one at a time." },
  { number: "08", label: "I miss you", detail: "A small way to make the distance feel a little softer." },
];

function FlowerIllustration() {
  return (
    <svg aria-hidden="true" className="experience-illustration flower-illustration" fill="none" viewBox="0 0 280 250">
      <path d="M139 224c-3-62 3-112 14-153M138 176c-26-13-43-32-53-56M142 155c29-15 47-36 54-63" stroke="currentColor" strokeLinecap="round" />
      <path d="M84 120c-21-4-31-18-31-39 21 1 35 13 40 34M195 92c20-7 36-2 48 15-17 13-36 12-51-3" stroke="currentColor" />
      <path d="M153 71c-20-11-24-28-12-49 19 9 26 25 19 43M153 71c17-16 34-15 51 1-13 18-31 21-48 10M153 71c-2 22-16 33-40 32-3-21 7-36 29-43" stroke="currentColor" />
      <circle cx="153" cy="71" fill="currentColor" r="8" />
      <path d="M138 224h35" stroke="currentColor" strokeLinecap="round" />
    </svg>
  );
}

function HugIllustration() {
  return (
    <svg aria-hidden="true" className="experience-illustration hug-illustration" fill="none" viewBox="0 0 280 250">
      <circle cx="112" cy="79" r="27" stroke="currentColor" />
      <circle cx="171" cy="79" r="27" stroke="currentColor" />
      <path d="M75 196c2-49 12-84 37-84 14 0 20 11 28 24 8-13 17-24 31-24 25 0 35 35 37 84" stroke="currentColor" />
      <path d="M65 129c25 3 42 18 51 45M215 129c-25 3-42 18-51 45M116 174c16 12 32 12 48 0" stroke="currentColor" strokeLinecap="round" />
      <path d="M140 51c7-14 26-9 26 6 0 13-26 27-26 27s-26-14-26-27c0-15 19-20 26-6Z" fill="currentColor" opacity=".2" stroke="currentColor" />
    </svg>
  );
}

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [letterOpen, setLetterOpen] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [recipient, setRecipient] = useState("Nora");
  const [sender, setSender] = useState("A.");
  const [theme, setTheme] = useState<"ivory" | "blush" | "wine">("ivory");

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <main className="relative min-h-screen bg-[#f4f0e8] text-[#2a1c1b]">
      <header className="absolute inset-x-0 top-0 z-50">
        <div className="mx-auto flex h-24 max-w-[1400px] items-center justify-between px-6 md:px-10 lg:px-14">
          <button className="wordmark group" onClick={() => scrollTo("home")} type="button">
            <AdoreLogoMark size={28} variant="bordeaux" priority />
            <span>Adore<span>Uoy</span><i>.</i></span>
          </button>

          <nav aria-label="Primary navigation" className="hidden items-center gap-10 md:flex">
            <button onClick={() => scrollTo("moments")} type="button">Experiences</button>
            <button onClick={() => scrollTo("how-it-works")} type="button">How it works</button>
            <button onClick={() => scrollTo("about")} type="button">Our story</button>
          </nav>

          <div className="hidden items-center gap-5 md:flex">
            <Link className="header-sign-in" href="/login">
              Sign in
            </Link>
            <Link className="primary-button" href="/signup">
              Create a moment <ArrowIcon />
            </Link>
          </div>
          <button
            aria-expanded={menuOpen}
            aria-label="Toggle navigation"
            className="grid h-11 w-11 place-items-center md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            type="button"
          >
            <MenuIcon open={menuOpen} />
          </button>
        </div>
        {menuOpen && (
          <div className="mx-5 border border-[#c9bcb0] bg-[#f4f0e8] p-6 shadow-xl md:hidden">
            <nav className="flex flex-col items-start gap-5 text-sm">
              <button onClick={() => scrollTo("moments")} type="button">Experiences</button>
              <button onClick={() => scrollTo("how-it-works")} type="button">How it works</button>
              <button onClick={() => scrollTo("about")} type="button">Our story</button>
              <Link className="mt-1 text-xs font-medium tracking-wide text-[#4c3834]" href="/login">
                Sign in
              </Link>
              <Link className="primary-button mt-2" href="/signup">
                Create a moment <ArrowIcon />
              </Link>
            </nav>
          </div>
        )}
      </header>

      <section
        ref={heroRef}
        className="hero-grid relative z-10 min-h-[860px] pt-32 lg:min-h-screen overflow-hidden bg-transparent"
        id="home"
      >
        {/* Living Hero Atmosphere: Sunset, Love Tree, Seated Lovers, Canopy Leaves (Fades on scroll) */}
        <LivingBackgroundWorld heroRef={heroRef} />

        <div className="relative z-20 mx-auto max-w-[1440px] px-6 pb-20 pt-16 md:px-10 lg:px-14 lg:pb-28 lg:pt-24">
          <div className="relative z-10 max-w-[640px]">
            <p className="eyebrow reveal-up">Made for one person, not everyone</p>
            <h1 className="hero-title reveal-up reveal-delay-1">
              Don’t just send a message.
              <em>Give them a moment.</em>
            </h1>
            <p className="reveal-up reveal-delay-2 mt-8 max-w-[540px] text-[17px] leading-8 text-[#6f5b56] md:text-lg">
              Create a beautiful, personal digital experience for someone you love—one they’ll want to open slowly
              and remember for a long time.
            </p>
            <div className="reveal-up reveal-delay-3 mt-10 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
              <button className="primary-button primary-button-large" onClick={() => scrollTo("create")} type="button">
                Create something beautiful <ArrowIcon />
              </button>
              <button className="text-link" onClick={() => scrollTo("how-it-works")} type="button">
                See how it works <ArrowIcon direction="down" />
              </button>
            </div>
          </div>
        </div>
        <button
          aria-label="Scroll to experiences"
          className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[.22em] text-[#836d66] xl:flex"
          onClick={() => scrollTo("moments")}
          type="button"
        >
          Discover <span className="h-10 w-px bg-[#a89289]" />
        </button>
      </section>

      <div className="emotion-ribbon relative z-30" aria-label="Messages of affection">
        <div>
          <span>I choose you.</span><i />
          <span>I miss your laugh.</span><i />
          <span>I’m so proud of you.</span><i />
          <span>You make life softer.</span><i />
          <span>I choose you.</span><i />
          <span>I miss your laugh.</span><i />
          <span>I’m so proud of you.</span><i />
          <span>You make life softer.</span><i />
        </div>
      </div>

      <section className="relative z-30 border-y border-[#cfc3b7] bg-[#2a1c1b] text-[#f6f0e8] shadow-2xl" id="about">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-6 py-20 md:px-10 lg:grid-cols-[.55fr_1.45fr] lg:px-14 lg:py-28">
          <p className="eyebrow !text-[#c7a6a0]">Why AdoreUoy</p>
          <div>
            <p className="statement">
              The words were never the problem.
              <span> It’s the way we deliver them.</span>
            </p>
            <div className="mt-14 grid gap-10 border-t border-white/20 pt-8 sm:grid-cols-2">
              <p className="max-w-sm text-sm leading-7 text-[#cbbfba]">
                Messages disappear into busy chats. AdoreUoy turns what you feel into a private, intentional
                experience created for one person.
              </p>
              <p className="max-w-sm text-sm leading-7 text-[#cbbfba]">
                No feed. No performance. Just a beautiful moment between you and someone who matters.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="memory-section relative z-10 bg-[#f4f0e8]/85 backdrop-blur-[1px]">
        <div className="mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-32 lg:px-14">
          <div className="memory-heading">
            <p className="eyebrow">What you’re really sending</p>
            <h2>
              That smile when they realize:
              <em>“You made this for me.”</em>
            </h2>
            <p>
              Not content. Not another notification. A tiny pause in their day that says, clearly and completely,
              <strong> you matter to me.</strong>
            </p>
          </div>

          <MemoryTrioCarousel />

          <p className="photo-credit text-center mt-10">
            Visual stories and authentic moments of affection, captured for AdoreUoy
          </p>
        </div>
      </section>

      <section className="relative z-10 bg-[#ebe4da]/85 backdrop-blur-[1px] py-24 md:py-32" id="moments">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-14">
          <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">The experience library</p>
              <h2 className="section-title mt-5">More than letters.<br /><em>A shape for every feeling.</em></h2>
            </div>
            <p className="max-w-sm text-sm leading-7 text-[#6f5b56]">
              Some feelings want to bloom. Some want to hold someone close. AdoreUoy gives each one a beautiful way
              to arrive.
            </p>
          </div>

          <div className="featured-experiences mt-16">
            <article className="experience-feature flowers-feature">
              <div className="experience-number">01 / Digital Flowers</div>
              <FlowerIllustration />
              <div className="experience-feature-copy">
                <p className="experience-kicker">Send something that keeps blooming</p>
                <h3>A bouquet made<br />of little meanings.</h3>
                <p>
                  Choose their flowers and hide a personal note inside each bloom. They open one by one, revealing
                  everything you wanted to say.
                </p>
              </div>
              <span className="coming-note">Coming soon</span>
            </article>

            <article className="experience-feature hug-feature">
              <div className="experience-number">02 / Send a Hug</div>
              <HugIllustration />
              <div className="experience-feature-copy">
                <p className="experience-kicker">For when you can’t be there</p>
                <h3>A little warmth,<br />sent across the distance.</h3>
                <p>
                  A soft, sound-led experience that says “I wish I could hold you right now” without needing many
                  words.
                </p>
              </div>
              <span className="coming-note">Coming soon</span>
            </article>
          </div>

          <div className="mt-5 border-t border-[#bcaea2]">
            {moments.map((moment) => (
              <article className="moment-row group" key={moment.number}>
                <span>{moment.number}</span>
                <h3>{moment.label}</h3>
                <p>{moment.detail}</p>
                <span className="moment-arrow"><ArrowIcon /></span>
              </article>
            ))}
          </div>
          <p className="mt-9 max-w-xl font-serif text-2xl leading-snug text-[#765e58] md:text-3xl">
            And soon: good mornings, goodnights, apologies, anniversaries, proposals, and all the little feelings in
            between.
          </p>
        </div>
      </section>

      <section className="relative z-10 bg-[#f4f0e8] py-24 md:py-32" id="how-it-works">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-14">
          <div className="grid gap-16 lg:grid-cols-[1fr_1.1fr] items-center">
            <div>
              <p className="eyebrow">Simple by design</p>
              <h2 className="section-title mt-5">Made by you.<br /><em>Felt by them.</em></h2>
              <ol className="steps mt-10">
                <li>
                  <span>01</span>
                  <div><h3>Choose your moment</h3><p>Start with an experience designed to carry what you feel.</p></div>
                </li>
                <li>
                  <span>02</span>
                  <div><h3>Make it theirs</h3><p>Add the words, music, photographs, and details only they would know.</p></div>
                </li>
                <li>
                  <span>03</span>
                  <div><h3>Send the link</h3><p>Share one private link. They tap, and the moment begins.</p></div>
                </li>
              </ol>
            </div>

            <div className="w-full flex items-center justify-center pt-8 lg:pt-0">
              <HeroStationeryCard recipient={recipient} sender={sender} />
            </div>
          </div>
        </div>
      </section>

      <section className="create-section relative z-10 bg-[#f4f0e8]/85 backdrop-blur-[1px] py-24 md:py-32" id="create">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-14">
          <div className="mb-14 text-center">
            <p className="eyebrow">Try it yourself</p>
            <h2 className="section-title mt-5">Begin with a name.</h2>
            <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-[#705c57]">
              Your first love letter is only a few thoughtful choices away.
            </p>
          </div>
          <div className="creator-shell">
            <div className="creator-controls">
              <div className="flex items-center justify-between border-b border-[#d3c6b8] pb-5">
                <span className="text-xs uppercase tracking-[.2em] text-[#8b756e]">Love letter</span>
                <span className="font-serif italic text-[#8b756e]">Draft</span>
              </div>
              <label>
                Who is this for?
                <input
                  maxLength={20}
                  onChange={(event) => setRecipient(event.target.value)}
                  placeholder="Their name"
                  value={recipient}
                />
              </label>
              <label>
                From
                <input
                  maxLength={20}
                  onChange={(event) => setSender(event.target.value)}
                  placeholder="Your name"
                  value={sender}
                />
              </label>
              <fieldset>
                <legend>Paper mood</legend>
                <div className="mt-3 flex gap-3">
                  {(["ivory", "blush", "wine"] as const).map((color) => (
                    <button
                      aria-label={`Choose ${color} theme`}
                      aria-pressed={theme === color}
                      className={`theme-dot theme-${color}`}
                      key={color}
                      onClick={() => setTheme(color)}
                      type="button"
                    />
                  ))}
                </div>
              </fieldset>
              <button className="primary-button primary-button-large mt-3 w-full justify-center" type="button">
                Start creating <ArrowIcon />
              </button>
              <p className="text-center text-[11px] tracking-wide text-[#99857e]">No design skills needed.</p>
            </div>

            <div className={`creator-preview preview-${theme}`}>
              <button
                aria-label={musicPlaying ? "Pause music preview" : "Play music preview"}
                className="music-button"
                onClick={() => setMusicPlaying(!musicPlaying)}
                type="button"
              >
                <span className={musicPlaying ? "music-bars is-playing" : "music-bars"}>
                  <i /><i /><i />
                </span>
                <PlayIcon paused={musicPlaying} />
                {musicPlaying ? "Playing our song" : "Play our song"}
              </button>
              <div className="preview-letter">
                <p>For {recipient || "someone special"}</p>
                <h3>I made this little corner of the internet just for you.</h3>
                <div className="preview-line" />
                <span>With all my love, {sender || "me"}</span>
              </div>
              <div className="preview-sparkle sparkle-one">✦</div>
              <div className="preview-sparkle sparkle-two">✦</div>
            </div>
          </div>
        </div>
      </section>

      <footer className="relative z-20 bg-[#2a1c1b] px-6 pb-8 pt-24 text-[#f5eee6] md:px-10 lg:px-14 lg:pt-28">
        <div className="mx-auto max-w-[1400px]">
          <div className="grid gap-14 lg:grid-cols-[1.45fr_.55fr]">
            <div>
              <p className="footer-title">There is someone<br />you’re thinking of.</p>
              <p className="mt-7 max-w-xl font-serif text-2xl italic leading-relaxed text-[#c9b8b1]">
                Maybe they’re sitting beside you. Maybe they’re a thousand miles away. Either way—make sure they know.
              </p>
              <button className="footer-cta mt-10" onClick={() => scrollTo("create")} type="button">
                Make something for them <ArrowIcon />
              </button>
            </div>
            <div className="flex flex-col justify-end gap-3 text-sm text-[#b9aaa4] lg:items-end">
              <p>Beautiful digital experiences for people you love.</p>
              <a href="mailto:hello@adoreuoy.com">hello@adoreuoy.com</a>
            </div>
          </div>
          <div className="mt-20 flex flex-col gap-5 border-t border-white/15 pt-6 text-xs text-[#93827c] sm:flex-row sm:items-center sm:justify-between">
            <div className="wordmark !text-[#f5eee6] group">
              <AdoreLogoMark size={26} variant="gold" />
              <span>Adore<span>Uoy</span><i>.</i></span>
            </div>
            <p>Made slowly, with feeling.</p>
            <p>© 2026 AdoreUoy</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
