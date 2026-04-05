import { BookingSection } from "@/components/sections/booking-section";
import { ContactSection } from "@/components/sections/contact-section";
import { HeroSection } from "@/components/sections/hero-section";
import { HowItWorksSection } from "@/components/sections/how-it-works-section";
import { PackagesSection } from "@/components/sections/packages-section";
import { SiteFooter } from "@/components/sections/site-footer";
import { TransformationSection } from "@/components/sections/transformation-section";
import { SiteHeader } from "@/components/site-header";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="relative overflow-x-clip">
        <HeroSection />
        <TransformationSection />
        <PackagesSection />
        <HowItWorksSection />
        <BookingSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
