"use client";

import { useState } from "react";

function HeadlightScene({ enhanced }: { enhanced: boolean }) {
  return (
    <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[2rem] bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.05),transparent_34%),linear-gradient(180deg,#07111a_0%,#010203_58%,#000_100%)] p-5 sm:p-7">
      <div className="flex items-center justify-between text-[0.68rem] uppercase tracking-[0.3em] text-white/52">
        <span>{enhanced ? "After" : "Before"}</span>
        <span>{enhanced ? "Crystal clear" : "Foggy lens"}</span>
      </div>

      <div className="relative mx-auto flex h-full w-full max-w-xl items-center justify-center">
        <div className="absolute h-28 w-[84%] rounded-[999px] bg-white/[0.03] blur-2xl" />
        <div className="absolute bottom-8 h-20 w-[72%] rounded-[999px] bg-black/80 blur-2xl" />
        <div className="absolute h-[7.5rem] w-[86%] rounded-[42%] border border-white/[0.08] bg-white/[0.03]" />
        <div className="absolute top-[36%] h-12 w-[44%] rounded-b-[999px] border-t border-white/10" />

        <div className="absolute left-[11%] top-[40%]">
          <div
            className={`absolute left-7 top-2 h-14 w-32 rounded-full blur-3xl ${
              enhanced ? "bg-sky-400/40" : "bg-amber-200/16"
            }`}
            style={{ animation: "pulseGlow 4s ease-in-out infinite" }}
          />
          <div
            className={`relative h-11 w-[4.5rem] rounded-full border ${
              enhanced
                ? "border-sky-200/80 bg-white/30 shadow-[0_0_35px_rgba(56,189,248,0.65)]"
                : "border-amber-50/20 bg-white/10 blur-[0.8px]"
            }`}
          />
        </div>

        <div className="absolute right-[11%] top-[40%]">
          <div
            className={`absolute right-7 top-2 h-14 w-32 rounded-full blur-3xl ${
              enhanced ? "bg-sky-400/40" : "bg-amber-200/16"
            }`}
            style={{ animation: "pulseGlow 4s ease-in-out infinite 0.4s" }}
          />
          <div
            className={`relative h-11 w-[4.5rem] rounded-full border ${
              enhanced
                ? "border-sky-200/80 bg-white/30 shadow-[0_0_35px_rgba(56,189,248,0.65)]"
                : "border-amber-50/20 bg-white/10 blur-[0.8px]"
            }`}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 text-xs text-white/62">
        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-3">
          {enhanced ? "Improved beam output" : "Yellowed outer layer"}
        </div>
        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-3 text-right">
          {enhanced ? "Sharper finish and gloss" : "Cloudy finish and haze"}
        </div>
      </div>
    </div>
  );
}

export function ComparisonSlider() {
  const [position, setPosition] = useState(58);

  return (
    <div className="glass-panel relative overflow-hidden rounded-[2rem] p-3 sm:p-4">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[1.6rem] sm:aspect-[16/10]">
        <HeadlightScene enhanced={false} />

        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <HeadlightScene enhanced />
        </div>

        <div
          className="pointer-events-none absolute inset-y-0 z-10 w-px bg-white/60 shadow-[0_0_20px_rgba(56,189,248,0.65)]"
          style={{ left: `calc(${position}% - 1px)` }}
        />
        <div
          className="pointer-events-none absolute top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/70 shadow-[0_0_30px_rgba(56,189,248,0.28)] backdrop-blur-md"
          style={{ left: `calc(${position}% - 24px)` }}
        >
          <div className="flex gap-1">
            <span className="h-4 w-px bg-white/70" />
            <span className="h-4 w-px bg-white/70" />
          </div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 to-transparent" />
      </div>

      <div className="px-2 pb-1 pt-4">
        <div className="mb-3 flex items-center justify-between text-[0.68rem] uppercase tracking-[0.3em] text-white/52">
          <span>Foggy</span>
          <span>Slide to reveal</span>
          <span>Like new</span>
        </div>
        <input
          aria-label="Before and after headlight comparison"
          type="range"
          min="20"
          max="80"
          value={position}
          onChange={(event) => setPosition(Number(event.target.value))}
          className="h-2 w-full cursor-pointer appearance-none rounded-full bg-white/10 accent-sky-400"
        />
      </div>
    </div>
  );
}
