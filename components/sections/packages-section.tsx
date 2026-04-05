import { Reveal } from "@/components/ui/reveal";

const packages = [
  {
    name: "Basic Restore",
    price: "$79",
    description: "A fast refresh for mild oxidation and surface haze.",
    features: [
      "Surface polish and clarity pass",
      "Improved lens appearance",
      "Mobile onsite service",
    ],
  },
  {
    name: "Premium Restore",
    price: "$119",
    description: "The signature service for deeper correction and shine.",
    features: [
      "Full restoration process",
      "Enhanced clarity and finish",
      "Most popular local package",
    ],
    featured: true,
  },
  {
    name: "Full Protection",
    price: "$149",
    description: "Restoration plus added protection for a longer-lasting look.",
    features: [
      "Premium restore included",
      "Protective finishing layer",
      "Best for daily drivers",
    ],
  },
];

export function PackagesSection() {
  return (
    <section id="packages" className="relative py-20 sm:py-24">
      <div className="section-shell">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Packages</span>
          <h2 className="font-display mt-5 text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl">
            Clear options. Premium presentation. Simple decision.
          </h2>
          <p className="mt-4 text-base leading-7 text-white/62">
            Choose the package that matches the level of restoration and
            protection you want. Each visit is fully mobile and focused on fast,
            clean results.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {packages.map((item, index) => (
            <Reveal key={item.name} delay={index * 90}>
              <article
                className={`glow-border glass-panel h-full rounded-[2rem] p-6 transition duration-300 hover:-translate-y-1 ${
                  item.featured ? "bg-sky-400/[0.08]" : ""
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-display text-xl font-semibold text-white">
                      {item.name}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-white/58">
                      {item.description}
                    </p>
                  </div>
                  {item.featured ? (
                    <span className="rounded-full border border-sky-300/25 bg-sky-400/14 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-sky-200">
                      Popular
                    </span>
                  ) : null}
                </div>

                <div className="mt-8 flex items-end justify-between gap-3">
                  <p className="font-display text-4xl font-semibold tracking-[-0.04em] text-white">
                    {item.price}
                  </p>
                  <p className="text-sm text-white/45">per visit</p>
                </div>

                <div className="mt-6 space-y-3">
                  {item.features.map((feature) => (
                    <div
                      key={feature}
                      className="rounded-2xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-sm text-white/72"
                    >
                      {feature}
                    </div>
                  ))}
                </div>

                <a href="#booking" className="secondary-button mt-8 w-full">
                  Select
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
