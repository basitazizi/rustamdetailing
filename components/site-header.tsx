const navItems = [
  { label: "Packages", href: "#packages" },
  { label: "Booking", href: "#booking" },
  { label: "Contact", href: "#contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 px-4 pt-4 sm:px-6">
      <div className="section-shell px-0">
        <div className="glass-panel rounded-[1.6rem] px-4 py-3">
          <div className="flex items-center justify-between gap-3">
            <a
              href="#top"
              className="font-display text-sm font-semibold uppercase tracking-[0.28em] text-white"
            >
              Rustam Detailing
            </a>
            <a href="#booking" className="primary-button px-4 py-2 text-xs">
              Book Now
            </a>
          </div>
          <nav className="mt-3 flex items-center gap-2 overflow-x-auto pb-1 text-sm text-white/70 md:mt-0 md:justify-end md:pb-0">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full border border-transparent px-3 py-2 transition hover:border-white/10 hover:bg-white/[0.04] hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
