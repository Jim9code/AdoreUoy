"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import Image from "next/image";
import CinematicDirectorCanvas, {
  CinematicPhase,
  CinematicEnvironment,
} from "@/components/CinematicDirectorCanvas";
import { FlowerVariety, VesselType } from "@/components/Realistic3DFlowerCanvas";

export type StationeryStyle = "envelope" | "scroll";

export interface ChoreographyConfig {
  recipientName: string;
  senderName: string;
  momentType?: "grand" | "flowers" | "letter" | "voice";
  flowerVariety?: FlowerVariety;
  flowerVessel?: VesselType;
  environment?: CinematicEnvironment;
  stationeryStyle?: StationeryStyle;
  title?: string;
  message?: string;
  signoff?: string;
  theme?: "ivory" | "blush" | "midnight";
  opening?: string;
  voiceNoteUrl?: string | null;
  music?: boolean;
  isRehearsal?: boolean;
  onExitRehearsal?: () => void;
  onSaveToGarden?: () => void;
  onReply?: () => void;
}

// Gentle Web Audio API synthesizer for the wax-seal break chime
function playSealBreakChime() {
  if (typeof window === "undefined") return;
  try {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();

    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6 (romantic harp chime)
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.08);

      gain.gain.setValueAtTime(0, ctx.currentTime + idx * 0.08);
      gain.gain.linearRampToValueAtTime(0.14, ctx.currentTime + idx * 0.08 + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + idx * 0.08 + 1.25);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(ctx.currentTime + idx * 0.08);
      osc.stop(ctx.currentTime + idx * 0.08 + 1.35);
    });
  } catch {
    // AudioContext blocked or not supported, ignore gracefully
  }
}

const CINEMATIC_MEDIA = {
  idleVideo: "/cinematic/My_first_board_clip1_idle_loop_ePozls8l.mp4",
  breakVideo: "/cinematic/My_first_board_clip2_seal_break_uvHLe_VJ.mp4",
  riseVideo: "/cinematic/My_first_board_clip3_letter_rise_q1DshxX7.mp4",
  restingCanvas: "/cinematic/My_first_board_K4_Rose_Bloom_Reveal_clean.jpg",
  idlePoster: "/cinematic/My_first_board_K1_Idle_Sealed_Envelope_A_kH6m4W.jpg",
};

export default function ChoreographySequence({
  recipientName = "Nora",
  senderName = "Alex",
  momentType = "grand",
  flowerVariety = "bouquet",
  flowerVessel = "glass-vase",
  environment = "crimson",
  stationeryStyle = "envelope",
  title = "The ordinary feels different with you",
  message = "I love the life we’re making in all the quiet, ordinary moments. The sleepy mornings, the long walks, the way you always know when I need a little more kindness. You make being known feel like the safest place in the world.",
  signoff = "Always, Alex",
  theme = "ivory",
  opening = "The Grand Unfurling",
  voiceNoteUrl = null,
  music = true,
  isRehearsal = false,
  onExitRehearsal,
  onSaveToGarden,
  onReply,
}: ChoreographyConfig) {
  const [phase, setPhase] = useState<CinematicPhase>("gateway");
  const [isSaved, setIsSaved] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [audioCurrentTime, setAudioCurrentTime] = useState(0);
  const [audioDuration, setAudioDuration] = useState(0);
  const [revealedWordCount, setRevealedWordCount] = useState(0);
  const [isLetterFolded, setIsLetterFolded] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const readingTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Cinematic Video Refs
  const idleVideoRef = useRef<HTMLVideoElement | null>(null);
  const breakVideoRef = useRef<HTMLVideoElement | null>(null);
  const riseVideoRef = useRef<HTMLVideoElement | null>(null);

  // Split message into words for live reveal
  const messageWords = useMemo(() => {
    return message.trim().split(/\s+/).filter(Boolean);
  }, [message]);

  const totalWords = messageWords.length;

  // Clean formatted names
  const cleanRecipient = recipientName.trim().replace(/^for\s+/i, "");
  const cleanSender = senderName.trim().replace(/^(from|always|with love),\s*/i, "") || "Alex";

  // Trigger seal break and start cinematic entrance
  const handleOpenGateway = () => {
    if (phase !== "gateway") return;
    playSealBreakChime();
    setPhase("entrance");
    if (stationeryStyle === "envelope" && breakVideoRef.current) {
      breakVideoRef.current.currentTime = 0;
      breakVideoRef.current.play().catch(() => {});
    }
  };

  const handleBreakVideoEnded = () => {
    if (phase === "entrance") {
      setPhase("unfurl");
    }
  };

  const handleRiseVideoEnded = () => {
    if (phase === "unfurl") {
      setPhase("reading");
    }
  };

  const toggleAudioPlay = () => {
    if (!audioRef.current || !voiceNoteUrl) return;
    if (isPlayingAudio) {
      audioRef.current.pause();
      setIsPlayingAudio(false);
    } else {
      audioRef.current
        .play()
        .then(() => setIsPlayingAudio(true))
        .catch(() => {});
    }
  };

  // Video and automatic timeline progression
  useEffect(() => {
    if (stationeryStyle === "envelope") {
      if (phase === "gateway") {
        if (idleVideoRef.current) {
          idleVideoRef.current.currentTime = 0;
          idleVideoRef.current.play().catch(() => {});
        }
      } else if (phase === "entrance") {
        if (breakVideoRef.current) {
          breakVideoRef.current.currentTime = 0;
          breakVideoRef.current.play().catch(() => {});
        }
        // Safety timeout fallback
        const timer = setTimeout(() => {
          setPhase("unfurl");
        }, 5100);
        return () => clearTimeout(timer);
      } else if (phase === "unfurl") {
        if (riseVideoRef.current) {
          riseVideoRef.current.currentTime = 0;
          riseVideoRef.current.play().catch(() => {});
        }
        // Safety timeout fallback
        const timer = setTimeout(() => {
          setPhase("reading");
        }, 5100);
        return () => clearTimeout(timer);
      }
    } else {
      // stationeryStyle === "scroll"
      if (phase === "entrance") {
        const timer = setTimeout(() => {
          setPhase("unfurl");
        }, 3400);
        return () => clearTimeout(timer);
      }
      if (phase === "unfurl") {
        const timer = setTimeout(() => {
          setPhase("reading");
        }, 1300);
        return () => clearTimeout(timer);
      }
    }
  }, [phase, stationeryStyle]);

  // Word-by-word reading logic
  useEffect(() => {
    if (phase !== "reading") return;

    // Reset words
    setRevealedWordCount(0);

    // If audio exists, play audio and sync to progress
    if (voiceNoteUrl && audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current
        .play()
        .then(() => {
          setIsPlayingAudio(true);
        })
        .catch(() => {
          setIsPlayingAudio(false);
        });
    }

    // Interval for organic cadence reading
    let currentIdx = 0;

    const scheduleNextWord = () => {
      if (currentIdx >= totalWords) {
        // Finished reading! Transition to unlocked
        setTimeout(() => {
          setPhase("unlocked");
        }, 1500);
        return;
      }

      const word = messageWords[currentIdx];
      currentIdx += 1;
      setRevealedWordCount(currentIdx);

      // Pacing delays for natural spoken cadence
      let delay = 240;
      if (word.endsWith(",") || word.endsWith(";")) delay = 460;
      if (word.endsWith(".") || word.endsWith("!") || word.endsWith("?")) delay = 680;

      readingTimerRef.current = setTimeout(scheduleNextWord, delay);
    };

    if (!voiceNoteUrl) {
      readingTimerRef.current = setTimeout(scheduleNextWord, 400);
    }

    return () => {
      if (readingTimerRef.current) clearTimeout(readingTimerRef.current);
    };
  }, [phase, totalWords, messageWords, voiceNoteUrl]);

  // Handle voice note audio time update
  const handleAudioTimeUpdate = () => {
    if (!audioRef.current || !voiceNoteUrl) return;
    const current = audioRef.current.currentTime;
    const dur = audioRef.current.duration || 1;
    setAudioCurrentTime(current);
    setAudioDuration(dur);

    // Map audio progress to word count
    const ratio = Math.min(1, current / dur);
    const targetWords = Math.floor(ratio * totalWords);
    setRevealedWordCount(Math.max(1, targetWords));
  };

  const handleAudioEnded = () => {
    setIsPlayingAudio(false);
    setRevealedWordCount(totalWords);
    setTimeout(() => {
      setPhase("unlocked");
    }, 1200);
  };

  const handleSkipToEnd = () => {
    if (readingTimerRef.current) clearTimeout(readingTimerRef.current);
    if (audioRef.current) {
      audioRef.current.pause();
      setIsPlayingAudio(false);
    }
    setRevealedWordCount(totalWords);
    setPhase("unlocked");
  };

  const handleReplay = () => {
    if (readingTimerRef.current) clearTimeout(readingTimerRef.current);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setIsPlayingAudio(false);
    }
    setRevealedWordCount(0);
    setIsLetterFolded(false);
    setPhase("gateway");
    if (stationeryStyle === "envelope" && idleVideoRef.current) {
      idleVideoRef.current.currentTime = 0;
      idleVideoRef.current.play().catch(() => {});
    }
  };

  const handleSaveGarden = () => {
    setIsSaved(true);
    onSaveToGarden?.();
  };

  const flowerDisplayName = flowerVariety
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

  return (
    <div
      className={`lusion-choreography-stage theme-${theme} phase-${phase} env-${environment} style-${stationeryStyle} ${
        isRehearsal ? "is-rehearsal" : ""
      }`}
    >
      {/* Audio Element for voice note */}
      {voiceNoteUrl && (
        <audio
          ref={audioRef}
          src={voiceNoteUrl}
          onTimeUpdate={handleAudioTimeUpdate}
          onEnded={handleAudioEnded}
          preload="auto"
        />
      )}

      {/* REHEARSAL TOP OVERLAY (If in director screening mode) */}
      {isRehearsal && (
        <header className="director-theater-bar">
          <div className="flex items-center gap-2.5">
            <span className="director-rec-dot" />
            <span className="text-[11px] font-mono tracking-widest uppercase text-[#f7e4df]">
              Director Screening · {phase.toUpperCase()}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleReplay}
              className="text-[11px] px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-[#f7e4df] backdrop-blur-md transition-colors cursor-pointer border border-white/20"
              type="button"
            >
              ↺ Replay
            </button>
            {phase !== "unlocked" && phase !== "gateway" && (
              <button
                onClick={handleSkipToEnd}
                className="text-[11px] px-3 py-1 rounded-full bg-[#8b2633] text-white hover:bg-[#a63342] transition-colors cursor-pointer border border-white/30"
                type="button"
              >
                ⏩ Skip to End
              </button>
            )}
            {onExitRehearsal && (
              <button
                onClick={onExitRehearsal}
                className="text-[11px] px-3 py-1 rounded-full bg-white/15 hover:bg-white/25 text-white backdrop-blur-md transition-colors cursor-pointer border border-white/20"
                type="button"
              >
                ✕ Exit Theater
              </button>
            )}
          </div>
        </header>
      )}

      {/* ========================================================================= */}
      {/* OPTION A: THE LUMA CINEMATIC FILM STAGE (For Vintage Italian Envelope)    */}
      {/* ========================================================================= */}
      {stationeryStyle === "envelope" ? (
        <div className="lusion-cinema-stage">
          {/* Ambient candle & marble lighting backdrop */}
          <div className="cinema-ambient-glow" />

          {/* Central Luxury Cinema Viewport */}
          <div className={`cinema-viewfinder ${isLetterFolded ? "is-folded" : ""}`}>
            {/* Top Atmospheric Shadow: seamlessly blends top lighting and conceals video watermark without any zoom */}
            <div className="cinema-top-atmosphere" />

            {/* Layer 1: Clip 1 (Idle loop) */}
            <video
              ref={idleVideoRef}
              src={CINEMATIC_MEDIA.idleVideo}
              poster={CINEMATIC_MEDIA.idlePoster}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              className={`cinema-layer-video transition-opacity duration-700 ${
                phase === "gateway" ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
              }`}
            />

            {/* Layer 2: Clip 2 (Seal Break) */}
            <video
              ref={breakVideoRef}
              src={CINEMATIC_MEDIA.breakVideo}
              muted
              playsInline
              preload="auto"
              onEnded={handleBreakVideoEnded}
              className={`cinema-layer-video transition-opacity duration-500 ${
                phase === "entrance" ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
              }`}
            />

            {/* Layer 3: Clip 3 (Letter Rise / Push In) */}
            <video
              ref={riseVideoRef}
              src={CINEMATIC_MEDIA.riseVideo}
              muted
              playsInline
              preload="auto"
              onEnded={handleRiseVideoEnded}
              className={`cinema-layer-video transition-opacity duration-500 ${
                phase === "unfurl" ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
              }`}
            />

            {/* Layer 4: Resting High-Res Canvas Image (Zero Zoom, Watermark-Free) */}
            <div
              className={`cinema-layer-image transition-opacity duration-700 ${
                phase === "reading" || phase === "unlocked"
                  ? "opacity-100 z-10"
                  : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              <Image
                src={CINEMATIC_MEDIA.restingCanvas}
                alt="Vintage Deckled Letter"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 480px"
                className="object-cover"
              />
            </div>

            {/* OVERLAY A: Act I Gateway Hotspot & Titles */}
            {phase === "gateway" && (
              <div className="cinema-gateway-overlay z-20">
                <div className="cinema-gateway-header">
                  <span className="cinema-kicker">A private keepsake</span>
                  <h1 className="cinema-recipient-title">
                    For {cleanRecipient},<br />
                    <em>with all my love.</em>
                  </h1>
                  <p className="cinema-sender-sub">From {cleanSender} · crafted only for you</p>
                </div>

                {/* Interactive Wax Seal Touch Target */}
                <button
                  onClick={handleOpenGateway}
                  className="cinema-seal-hotspot cursor-pointer group"
                  type="button"
                  title="Click to break wax seal"
                >
                  <span className="seal-pulse-ring" />
                  <span className="seal-prompt-pill">
                    <span>✦</span> Break wax seal to open
                  </span>
                </button>
              </div>
            )}

            {/* OVERLAY B: Act II / III Skip Button & Step Badge */}
            {(phase === "entrance" || phase === "unfurl") && (
              <div className="cinema-transition-controls z-20">
                <span className="cinema-step-badge">
                  {phase === "entrance" ? "01 · Breaking Wax Seal" : "02 · Unveiling Letter"}
                </span>
                <button
                  onClick={handleSkipToEnd}
                  className="cinema-skip-pill cursor-pointer"
                  type="button"
                >
                  Skip to letter ⏩
                </button>
              </div>
            )}

            {/* OVERLAY C: Act IV Living Fountain-Pen Ink on the Resting Stationery */}
            {(phase === "reading" || phase === "unlocked") && (
              <div
                className={`cinema-letter-overlay z-20 transition-all duration-700 ${
                  isLetterFolded ? "opacity-0 pointer-events-none translate-y-12" : "opacity-100"
                }`}
              >
                <article className="cinema-letter-card">
                  {/* Organic Obstacle Floats: Text wraps gracefully around the blooming rose and fallen petals */}
                  <div className="rose-contour-obstacle" aria-hidden="true" />
                  <div className="petals-contour-obstacle" aria-hidden="true" />

                  {/* Postal Watermark Bar */}
                  <div className="cinema-postal-bar">
                    <span className="postal-villa">Villa San Michele · Florence</span>
                    <span className="postal-tag">A Cherished Moment</span>
                  </div>

                  <div className="cinema-postal-rule" />

                  {/* Salutation in script */}
                  <p className="cinema-salutation-script">Dearest {cleanRecipient},</p>

                  {/* Letter Title */}
                  <h2 className="cinema-letter-title">{title}</h2>

                  {/* Voice Capsule Bar (If audio is present) */}
                  {voiceNoteUrl && (
                    <div
                      className={`parchment-voice-bar ${
                        isPlayingAudio ? "is-playing" : ""
                      } cursor-pointer`}
                      onClick={toggleAudioPlay}
                    >
                      <div className="voice-bar-icon">
                        {isPlayingAudio ? "⏸" : "▶"}
                      </div>
                      <div className="voice-bar-waveform">
                        {Array.from({ length: 24 }).map((_, i) => (
                          <span
                            key={i}
                            className="waveform-stem"
                            style={{
                              height: isPlayingAudio
                                ? `${Math.sin(i * 0.45) * 45 + 50}%`
                                : "30%",
                              animationDelay: `${i * 50}ms`,
                            }}
                          />
                        ))}
                      </div>
                      <div className="voice-bar-timer">
                        {audioCurrentTime > 0
                          ? `${Math.floor(audioCurrentTime)}s`
                          : "Spoken Voice"}
                      </div>
                    </div>
                  )}

                  {/* Living Fountain-Pen Ink Body */}
                  <div className="cinema-ink-body">
                    {messageWords.map((word, index) => {
                      const isRevealed = phase === "unlocked" || index < revealedWordCount;
                      const isCurrentlySpeaking =
                        phase === "reading" && index === revealedWordCount - 1;

                      return (
                        <span
                          key={index}
                          className={`living-ink-word ${
                            isRevealed ? "is-revealed" : "is-whisper"
                          } ${isCurrentlySpeaking ? "is-speaking" : ""}`}
                        >
                          {word}{" "}
                        </span>
                      );
                    })}
                  </div>

                  {/* Signoff Script */}
                  <div
                    className={`cinema-signoff-flourish transition-all duration-700 ${
                      phase === "unlocked" || revealedWordCount >= totalWords
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-2"
                    }`}
                  >
                    <p className="signoff-cursive">{signoff}</p>
                  </div>
                </article>
              </div>
            )}

            {/* Floating Action Dock when Unlocked */}
            {phase === "unlocked" && (
              <footer className="cinema-unlocked-dock z-30">
                <div className="dock-actions">
                  <button
                    onClick={handleSaveGarden}
                    className={`dock-btn dock-btn-save cursor-pointer ${
                      isSaved ? "is-saved" : ""
                    }`}
                    type="button"
                  >
                    {isSaved ? "✓ Kept in Living Garden" : "💐 Keep in Living Garden"}
                  </button>

                  <button
                    onClick={onReply}
                    className="dock-btn dock-btn-reply cursor-pointer"
                    type="button"
                  >
                    💌 Send Love Back
                  </button>

                  <button
                    onClick={handleReplay}
                    className="dock-btn-sub cursor-pointer"
                    type="button"
                  >
                    ↺ Replay Ceremony
                  </button>
                </div>
              </footer>
            )}
          </div>

          {/* Top Bar with Brand & Fold Toggle */}
          <div className="cinema-top-bar z-40">
            <span className="editorial-brand">AdoreUoy</span>
            <span className="editorial-for">For {cleanRecipient} from {cleanSender}</span>
            <div className="flex items-center gap-2">
              {(phase === "reading" || phase === "unlocked") && (
                <button
                  onClick={() => setIsLetterFolded((prev) => !prev)}
                  className="letter-fold-toggle-pill cursor-pointer"
                  type="button"
                  title={isLetterFolded ? "Read letter" : "Fold letter to admire flower"}
                >
                  {isLetterFolded ? "📖 Read letter" : "⤓ Fold letter & admire"}
                </button>
              )}
              {phase === "reading" && (
                <button
                  onClick={handleSkipToEnd}
                  className="editorial-skip-btn cursor-pointer"
                  type="button"
                >
                  Read in full ⏩
                </button>
              )}
            </div>
          </div>
        </div>
      ) : (
        /* ========================================================================= */
        /* OPTION B: 3D WEBGL BOTANICAL CANVAS + ROYAL PARCHMENT SCROLL              */
        /* ========================================================================= */
        <>
          {/* FULL-BLEED 3D CINEMATIC WEBGL CANVAS */}
          <CinematicDirectorCanvas
            phase={phase}
            variety={flowerVariety}
            vessel={flowerVessel}
            environment={environment}
            letterFolded={isLetterFolded}
            onSealClick={handleOpenGateway}
            className="lusion-webgl-backdrop"
          />

          {/* Gateway overlay for scroll */}
          {phase === "gateway" && (
            <div className="lusion-gateway-overlay">
              <p className="gateway-kicker">A private moment has found you</p>
              <h1 className="gateway-headline">
                For {cleanRecipient},<br />
                <em>with all my love.</em>
              </h1>
              <p className="gateway-sender-sub">
                From {cleanSender} · crafted only for you
              </p>

              <button
                onClick={handleOpenGateway}
                className="gateway-seal-prompt-pill cursor-pointer"
                type="button"
              >
                <span>✦</span> Click the wax seal to unveil
              </button>
            </div>
          )}

          {/* Entrance badge for scroll */}
          {phase === "entrance" && (
            <div className="lusion-entrance-badge">
              <span className="badge-eyebrow">01 · Cinematic Arrival</span>
              <h2 className="badge-flower-name">{flowerDisplayName}</h2>
              <p className="badge-sub">Preserved botanical keepsake</p>
              <button
                onClick={() => setPhase("unfurl")}
                className="entrance-skip-pill cursor-pointer"
                type="button"
              >
                View letter ⏩
              </button>
            </div>
          )}

          {/* Editorial side-by-side stage for Royal Scroll */}
          {(phase === "unfurl" || phase === "reading" || phase === "unlocked") && (
            <div className={`lusion-editorial-stage ${isLetterFolded ? "is-folded" : "is-expanded"}`}>
              {/* Top minimal status bar */}
              <div className="editorial-top-bar">
                <span className="editorial-brand">AdoreUoy</span>
                <span className="editorial-for">For {cleanRecipient} from {cleanSender}</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsLetterFolded((prev) => !prev)}
                    className="letter-fold-toggle-pill cursor-pointer"
                    type="button"
                    title={isLetterFolded ? "Read love letter" : "Fold letter to admire flower"}
                  >
                    {isLetterFolded ? "📖 Read letter" : "⤓ Fold letter & inspect flower"}
                  </button>
                  {phase === "reading" && (
                    <button
                      onClick={handleSkipToEnd}
                      className="editorial-skip-btn cursor-pointer"
                      type="button"
                    >
                      Read in full ⏩
                    </button>
                  )}
                </div>
              </div>

              {/* Royal Scroll Panel */}
              <div className="editorial-right-panel">
                <div
                  className={`royal-scroll-assembly ${
                    phase === "unfurl" ? "is-unfurling" : "is-unfurled"
                  } ${isLetterFolded ? "is-minimized" : ""}`}
                >
                  {/* Top Wooden Finial Scroll Rod */}
                  <div className="scroll-wood-rod-top">
                    <div className="rod-finial-left" />
                    <div className="rod-body" />
                    <div className="rod-finial-right" />
                  </div>

                  {/* Aged Parchment Stationery Body */}
                  <article className="scroll-parchment-body">
                    <div className="scroll-royal-filigree">
                      <Image
                        src="/brand/adore-heart-bordeaux.png"
                        alt="Royal Filigree"
                        width={22}
                        height={22}
                      />
                    </div>

                    <div className="scroll-proclamation-header">
                      <span>Royal Keepsake</span>
                      <time>AdoreUoy Living Archive</time>
                    </div>

                    <div className="scroll-ornate-divider" />

                    <p className="letter-salutation-script">For {cleanRecipient} —</p>

                    <h2 className="scroll-title">{title}</h2>

                    {/* Voice Capsule Bar */}
                    {voiceNoteUrl && (
                      <div
                        className={`parchment-voice-bar ${
                          isPlayingAudio ? "is-playing" : ""
                        } cursor-pointer`}
                        onClick={toggleAudioPlay}
                      >
                        <div className="voice-bar-icon">
                          {isPlayingAudio ? "⏸" : "▶"}
                        </div>
                        <div className="voice-bar-waveform">
                          {Array.from({ length: 28 }).map((_, i) => (
                            <span
                              key={i}
                              className="waveform-stem"
                              style={{
                                height: isPlayingAudio
                                  ? `${Math.sin(i * 0.45) * 45 + 50}%`
                                  : "30%",
                                animationDelay: `${i * 50}ms`,
                              }}
                            />
                          ))}
                        </div>
                        <div className="voice-bar-timer">
                          {audioCurrentTime > 0
                            ? `${Math.floor(audioCurrentTime)}s`
                            : "Spoken Voice"}
                        </div>
                      </div>
                    )}

                    {/* Living Ink Streaming */}
                    <div className="scroll-living-ink-body">
                      {messageWords.map((word, index) => {
                        const isRevealed = phase === "unlocked" || index < revealedWordCount;
                        const isCurrentlySpeaking =
                          phase === "reading" && index === revealedWordCount - 1;

                        return (
                          <span
                            key={index}
                            className={`living-ink-word ${
                              isRevealed ? "is-revealed" : "is-whisper"
                            } ${isCurrentlySpeaking ? "is-speaking" : ""}`}
                          >
                            {word}{" "}
                          </span>
                        );
                      })}
                    </div>

                    {/* Signoff Flourish */}
                    <div
                      className={`scroll-signoff-flourish ${
                        phase === "unlocked" || revealedWordCount >= totalWords
                          ? "is-visible"
                          : "is-hidden"
                      }`}
                    >
                      <p className="signoff-cursive">{signoff}</p>
                    </div>
                  </article>

                  {/* Bottom Curled Scroll End */}
                  <div className="scroll-wood-rod-bottom">
                    <div className="rod-finial-left" />
                    <div className="rod-body" />
                    <div className="rod-finial-right" />
                  </div>
                </div>

                {/* UNLOCKED FLOATING ACTION DOCK */}
                {phase === "unlocked" && (
                  <footer className="editorial-unlocked-dock">
                    <p className="dock-hint">✦ 3D camera unlocked · Drag to orbit in 360°</p>
                    <div className="dock-actions">
                      <button
                        onClick={handleSaveGarden}
                        className={`dock-btn dock-btn-save cursor-pointer ${
                          isSaved ? "is-saved" : ""
                        }`}
                        type="button"
                      >
                        {isSaved
                          ? "✓ Preserved in Your Living Garden"
                          : "💐 Keep Flower in Living Garden"}
                      </button>

                      <button
                        onClick={onReply}
                        className="dock-btn dock-btn-reply cursor-pointer"
                        type="button"
                      >
                        💌 Send Love Back to {cleanSender}
                      </button>

                      <button
                        onClick={handleReplay}
                        className="dock-btn-sub cursor-pointer"
                        type="button"
                      >
                        ↺ Replay Ceremony
                      </button>
                    </div>
                  </footer>
                )}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
