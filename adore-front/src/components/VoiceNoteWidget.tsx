"use client";

import { useEffect, useRef, useState } from "react";

interface VoiceNoteWidgetProps {
  onAudioChange?: (audioUrl: string | null) => void;
  className?: string;
}

export default function VoiceNoteWidget({
  onAudioChange,
  className = "",
}: VoiceNoteWidgetProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const audioElementRef = useRef<HTMLAudioElement | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Clean up
  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (audioUrl) URL.revokeObjectURL(audioUrl);
    };
  }, [audioUrl]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      setHasPermission(true);
      audioChunksRef.current = [];

      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: "audio/webm" });
        const url = URL.createObjectURL(audioBlob);
        setAudioUrl(url);
        onAudioChange?.(url);
        stream.getTracks().forEach((track) => track.stop());
      };

      mediaRecorder.start(100);
      setIsRecording(true);
      setDuration(0);

      timerRef.current = setInterval(() => {
        setDuration((prev) => {
          if (prev >= 60) {
            stopRecording();
            return 60;
          }
          return prev + 1;
        });
      }, 1000);
    } catch {
      setHasPermission(false);
      alert("Please allow microphone access to record your voice note, or try on an audio-supported browser.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      if (timerRef.current) clearInterval(timerRef.current);
    }
  };

  const togglePlayback = () => {
    if (!audioElementRef.current || !audioUrl) return;

    if (isPlaying) {
      audioElementRef.current.pause();
      setIsPlaying(false);
    } else {
      audioElementRef.current.play();
      setIsPlaying(true);
    }
  };

  const deleteRecording = () => {
    if (audioUrl) URL.revokeObjectURL(audioUrl);
    setAudioUrl(null);
    setIsPlaying(false);
    setDuration(0);
    setCurrentTime(0);
    onAudioChange?.(null);
  };

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remaining = Math.floor(secs % 60);
    return `${mins}:${remaining.toString().padStart(2, "0")}`;
  };

  return (
    <div
      className={`border border-[#d9cec3] bg-[#fffaf5] p-5 rounded-sm transition-all duration-300 ${className}`}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#9f3341]" />
          <h4 className="font-serif text-base text-[#4a3430]">Your Voice Note</h4>
        </div>
        <span className="text-[10px] tracking-wider text-[#9f857e] uppercase font-mono">
          Max 60 seconds
        </span>
      </div>

      <p className="text-xs text-[#7e6963] leading-relaxed mb-4">
        Read your letter or whisper a private secret. Nothing is more intimate than hearing your actual voice.
      </p>

      {/* Recording in progress */}
      {isRecording && (
        <div className="flex flex-col items-center justify-center p-6 bg-[#fbf2ec] border border-[#e8b8b7] rounded-sm animate-pulse">
          <div className="flex items-center gap-1.5 h-8 mb-3">
            {[40, 75, 55, 95, 30, 85, 60, 100, 45, 90, 70, 40].map((height, idx) => (
              <span
                key={idx}
                className="w-1 bg-[#9f3341] rounded-full transition-all duration-150 animate-bounce"
                style={{
                  height: `${height}%`,
                  animationDelay: `${idx * 0.08}s`,
                }}
              />
            ))}
          </div>
          <span className="font-mono text-sm font-semibold text-[#9f3341] tracking-widest mb-3">
            REC {formatTime(duration)}
          </span>
          <button
            type="button"
            onClick={stopRecording}
            className="px-5 py-2 rounded-full bg-[#9f3341] text-white text-xs font-medium tracking-wide shadow-md hover:bg-[#852935] transition-colors"
          >
            ⏹ Done Recording
          </button>
        </div>
      )}

      {/* Recorded State */}
      {!isRecording && audioUrl && (
        <div className="flex flex-col gap-3 p-4 bg-[#f8efe7] border border-[#ddcfc3] rounded-sm">
          <audio
            ref={audioElementRef}
            src={audioUrl}
            onTimeUpdate={(e) => setCurrentTime((e.target as HTMLAudioElement).currentTime)}
            onEnded={() => setIsPlaying(false)}
          />
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={togglePlayback}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#3a2023] text-[#fff4ec] text-xs font-medium hover:bg-[#522e33] transition-colors shadow-sm"
            >
              <span>{isPlaying ? "⏸ Pause" : "▶ Play Voice Note"}</span>
            </button>
            <span className="font-mono text-xs text-[#826a63]">
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
            <button
              type="button"
              onClick={deleteRecording}
              className="text-xs text-[#9f3341] hover:underline"
            >
              Delete & re-record
            </button>
          </div>
        </div>
      )}

      {/* Idle / Initial State */}
      {!isRecording && !audioUrl && (
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={startRecording}
            className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-sm border border-[#9f3341] bg-[#fff5f2] hover:bg-[#ffece7] text-[#9f3341] text-xs font-semibold tracking-wide transition-all duration-200"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-[#9f3341] animate-ping" />
            <span>Record Voice Note</span>
          </button>
        </div>
      )}
    </div>
  );
}
