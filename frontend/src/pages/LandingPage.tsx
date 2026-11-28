import { Badge } from "@/components/ui/badge";
import LandingPageMenu from "@/components/landingPage/LandingPageMenu";
import HeroSection from "@/components/landingPage/HeroSection";
import FeaturesSection from "@/components/landingPage/FeaturesSection";
import AccordionsSection from "@/components/landingPage/AccordionsSection";
import FooterSection from "@/components/landingPage/FooterSection";

const LandingPage = () => {
  return (
    <div className={"min-h-screen bg-white"}>
      <LandingPageMenu />
      <main>
        <div className="relative isolate overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-cover bg-center bg-no-repeat bg-[url(/image/japanese-landscape-mobile.webp)] md:bg-[url(/image/japanese-landscape-desktop.webp)]" />
          <div className="px-5 md:px-30">
            <HeroSection />
            <FeaturesSection />
          </div>
        </div>

        <div className="flex flex-col justify-center items-center gap-2 px-5 md:px-30">
          <Badge className="p-4 bg-violet-100 text-primary">
            Choose how you want to start
          </Badge>
          <p className="text-2xl font-semibold">Three ways to get started</p>
          <AccordionsSection />
        </div>
        <footer className="bg-violet-50 py-3 px-5 md:px-30">
          <FooterSection />
        </footer>
      </main>
    </div>
  );
};

export default LandingPage;
