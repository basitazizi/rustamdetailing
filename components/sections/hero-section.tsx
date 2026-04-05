import { Reveal } from "@/components/ui/reveal";

const stats = [
  { value: "30-45 min", label: "Typical onsite service" },
  { value: "100%", label: "Satisfaction guarantee" },
  { value: "Mobile", label: "We come to you" },
];

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden pb-14 pt-8"
    >
      <div className="spotlight left-[-8rem] top-10 h-64 w-64 bg-sky-400/20" />
      <div
        className="spotlight right-[-3rem] top-1/4 h-72 w-72 bg-white/10"
        style={{ animation: "drift 12s ease-in-out infinite" }}
      />
      <div className="section-shell grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        <Reveal className="relative z-10">
          <span className="eyebrow">Premium mobile restoration</span>
          <h1 className="font-display mt-5 max-w-xl text-4xl font-semibold leading-[1.02] tracking-[-0.04em] text-white sm:text-5xl">
            Restore Your Headlights to Like New
          </h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-white/68 sm:text-lg">
            Mobile headlight restoration at your location. Fast, affordable,
            guaranteed.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#booking" className="primary-button">
              Book Now
            </a>
            <a href="#packages" className="secondary-button">
              View Packages
            </a>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="glass-panel rounded-[1.5rem] p-4 text-left"
              >
                <p className="font-display text-lg font-semibold text-white">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-white/60">{stat.label}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={120} className="relative">
          <div
            className="glass-panel light-sweep relative overflow-hidden rounded-[2rem] p-4 sm:p-5"
            style={{ animation: "floatPanel 6s ease-in-out infinite" }}
          >
            <div className="absolute inset-x-6 top-5 flex items-center justify-between text-[0.66rem] uppercase tracking-[0.28em] text-white/55">
              <span>Onsite service</span>
              <span>Headlight glow</span>
            </div>

            <div className="relative mt-10 aspect-[4/5] overflow-hidden rounded-[1.7rem] border border-white/10 bg-[linear-gradient(180deg,rgba(8,13,18,0.92),rgba(0,0,0,0.98))] p-6 sm:aspect-[4/4]">
              <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white/8 to-transparent" />
              <div className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-400/10 blur-3xl" />
              <div className="absolute left-[8%] top-[45%] h-[4.5rem] w-36 rounded-full bg-sky-400/28 blur-3xl" />
              <div className="absolute right-[8%] top-[45%] h-[4.5rem] w-36 rounded-full bg-sky-400/28 blur-3xl" />
              <div className="absolute bottom-10 left-1/2 h-20 w-[78%] -translate-x-1/2 rounded-[999px] bg-black/80 blur-2xl" />

              <div className="relative flex h-full flex-col justify-between">
                <div className="grid grid-cols-2 gap-3 text-xs text-white/60">
                  <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-3">
                    Yellowing removed
                  </div>
                  <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-3 text-right">
                    Crisp finish restored
                  </div>
                </div>

                <div className="relative mx-auto h-52 w-full max-w-sm">
                  <div className="absolute inset-x-[6%] top-[36%] h-28 rounded-[45%] border border-white/[0.08] bg-white/[0.03]" />
                  <div className="absolute left-[11%] top-[43%]">
                    <div
                      className="absolute left-7 top-0 h-16 w-32 rounded-full bg-sky-300/40 blur-3xl"
                      style={{ animation: "pulseGlow 4s ease-in-out infinite" }}
                    />
                    <div className="h-11 w-[4.5rem] rounded-full border border-sky-100/85 bg-white/35 shadow-[0_0_38px_rgba(56,189,248,0.68)]" />
                  </div>
                  <div className="absolute right-[11%] top-[43%]">
                    <div
                      className="absolute right-7 top-0 h-16 w-32 rounded-full bg-sky-300/40 blur-3xl"
                      style={{
                        animation: "pulseGlow 4s ease-in-out infinite 0.35s",
                      }}
                    />
                    <div className="h-11 w-[4.5rem] rounded-full border border-sky-100/85 bg-white/35 shadow-[0_0_38px_rgba(56,189,248,0.68)]" />
                  </div>
                  <div className="absolute left-1/2 top-[30%] h-10 w-[42%] -translate-x-1/2 rounded-b-[999px] border-t border-white/10" />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-[1.4rem] border border-white/[0.08] bg-black/35 p-4">
                    <p className="text-[0.68rem] uppercase tracking-[0.3em] text-white/45">
                      Before
                    </p>
                    <p className="mt-2 text-sm text-white/72">
                      Haze, oxidation, reduced light output.
                    </p>
                  </div>
                  <div className="rounded-[1.4rem] border border-sky-300/20 bg-sky-400/10 p-4">
                    <p className="text-[0.68rem] uppercase tracking-[0.3em] text-sky-200/72">
                      After
                    </p>
                    <p className="mt-2 text-sm text-white/85">
                      Clearer lenses and a brighter, cleaner look.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
