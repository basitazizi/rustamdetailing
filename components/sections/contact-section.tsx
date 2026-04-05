import { Reveal } from "@/components/ui/reveal";

const contactItems = [
  {
    label: "Phone",
    value: "Add local business number",
  },
  {
    label: "Service area",
    value: "Mobile service across your local area and nearby neighborhoods",
  },
  {
    label: "Guarantee",
    value: "100% satisfaction guaranteed on every visit",
  },
];

export function ContactSection() {
  return (
    <section id="contact" className="relative py-20 sm:py-24">
      <div className="section-shell">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Contact</span>
          <h2 className="font-display mt-5 text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl">
            Clean, direct contact details with no clutter.
          </h2>
          <p className="mt-4 text-base leading-7 text-white/62">
            Keep the experience simple: local service, fast responses, and a
            clear promise of quality.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {contactItems.map((item, index) => (
            <Reveal key={item.label} delay={index * 90}>
              <div className="glass-panel h-full rounded-[2rem] p-6">
                <p className="text-[0.68rem] uppercase tracking-[0.3em] text-white/45">
                  {item.label}
                </p>
                <p className="mt-4 font-display text-xl leading-8 text-white">
                  {item.value}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
