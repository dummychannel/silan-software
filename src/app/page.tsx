import { HeroSection } from "@/components/home/HeroSection";
import { LightsaberWorkbench } from "@/components/home/LightsaberWorkbench";
import { TrustStrip } from "@/components/home/TrustStrip";
import { IsometricStackSection } from "@/components/home/IsometricStackSection";
import { BentoCapabilities } from "@/components/home/BentoCapabilities";
import { EditorialDeliveryBand } from "@/components/home/EditorialDeliveryBand";
import { EngineeringLabSection } from "@/components/home/EngineeringLabSection";
import { FaqSection } from "@/components/home/FaqSection";
import { CtaSection } from "@/components/home/CtaSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <LightsaberWorkbench />
      <TrustStrip />
      <IsometricStackSection />
      <BentoCapabilities />
      <EditorialDeliveryBand />
      <EngineeringLabSection />
      <FaqSection />
      <CtaSection />
    </>
  );
}
