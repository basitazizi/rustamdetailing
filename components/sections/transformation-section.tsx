import { ComparisonSlider } from "@/components/ui/comparison-slider";
import { Reveal } from "@/components/ui/reveal";

const trustPoints = [
  "Visible transformation customers can notice immediately",
  "Restoration-focused finish with crisp blue-white glow styling",
  "Designed for fast local bookings without unnecessary friction",
];

export function TransformationSection() {
  return (
    <section className="relative py-20 sm:py-24">
      <div className="section-shell grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <Reveal>
          <span className="eyebrow">Before / after</span>
          <h2 className="font-display mt-5 max-w-md text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl">
            Trust starts with a clear transformation.
          </h2>
          <p className="mt-4 max-w-md text-base leading-7 text-white/64">
            The difference should be obvious at a glance. Use the slider to see
            the hazy lens look transition into a brighter, cleaner finish.
          </p>

          <div className="mt-6 space-y-3">
            {trustPoints.map((point, index) => (
              <div
                key={point}
                className="glass-panel rounded-[1.4rem] px-4 py-3 text-sm text-white/72"
              >
                <span className="mr-3 font-display text-sky-300">
                  0{index + 1}
                </span>
                {point}
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={120}>
          <ComparisonSlider />
        </Reveal>
      </div>
    </section>
  );
}
