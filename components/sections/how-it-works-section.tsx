import { Reveal } from "@/components/ui/reveal";

const steps = [
  {
    title: "Book online",
    description:
      "Pick a preferred day, time, and location in a simple mobile flow.",
  },
  {
    title: "We come to you",
    description:
      "Rustam Detailing arrives onsite so you do not have to wait at a shop.",
  },
  {
    title: "Restore headlights",
    description:
      "Your lenses are restored for a cleaner finish and better visual impact.",
  },
];

export function HowItWorksSection() {
  return (
    <section className="relative py-20 sm:py-24">
      <div className="section-shell">
        <Reveal className="max-w-2xl">
          <span className="eyebrow">How it works</span>
          <h2 className="font-display mt-5 text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl">
            A fast three-step process built for local customers.
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {steps.map((step, index) => (
            <Reveal key={step.title} delay={index * 90}>
              <div className="glass-panel h-full rounded-[2rem] p-6">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-sky-300/25 bg-sky-400/10 font-display text-lg text-sky-200 shadow-[0_0_28px_rgba(56,189,248,0.18)]">
                    0{index + 1}
                  </div>
                  <div className="h-px flex-1 bg-gradient-to-r from-sky-300/35 to-transparent" />
                </div>
                <h3 className="font-display mt-6 text-xl font-semibold text-white">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-white/62">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
