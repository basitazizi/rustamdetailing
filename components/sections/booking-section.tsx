import { BookingForm } from "@/components/ui/booking-form";
import { Reveal } from "@/components/ui/reveal";

export function BookingSection() {
  return (
    <section id="booking" className="relative py-20 sm:py-24">
      <div className="spotlight right-10 top-12 h-56 w-56 bg-sky-400/12" />
      <div className="section-shell grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <Reveal>
          <span className="eyebrow">Booking demo</span>
          <h2 className="font-display mt-5 text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl">
            Built to convert quickly on mobile.
          </h2>
          <p className="mt-4 max-w-md text-base leading-7 text-white/64">
            The booking flow keeps the essentials upfront so local customers can
            request service without friction. This demo keeps the UI realistic
            while the live submission hookup is still pending.
          </p>

          <div className="mt-6 space-y-3">
            <div className="glass-panel rounded-[1.4rem] p-4 text-sm text-white/72">
              Same-screen inputs with large touch targets
            </div>
            <div className="glass-panel rounded-[1.4rem] p-4 text-sm text-white/72">
              Focused on fast booking rather than a long form
            </div>
            <div className="glass-panel rounded-[1.4rem] p-4 text-sm text-white/72">
              Clear status message after submission
            </div>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="glow-border glass-panel rounded-[2rem] p-5 sm:p-6">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="font-display text-xl font-semibold text-white">
                  Reserve your spot
                </p>
                <p className="mt-1 text-sm text-white/52">
                  Demo UI for a future live booking flow
                </p>
              </div>
              <div className="rounded-full border border-sky-300/25 bg-sky-400/12 px-3 py-1 text-[0.68rem] uppercase tracking-[0.28em] text-sky-200">
                Mobile first
              </div>
            </div>
            <BookingForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
