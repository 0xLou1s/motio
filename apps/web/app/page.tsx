import { Header } from "@/components/layouts/header";
import FaqsSection from "@/containers/faqs-section";
import HeroSection from "@/containers/hero-section";

export default function Page() {
  return (
    <div className="w-full h-[90rem]] min-h-screen">
      <Header />
      <div className="px-2 mb-2">
        <div className="w-full max-w-7xl mx-auto border-x">
          <div className="divide-y border-b">
            <HeroSection />
            <FaqsSection />
          </div>
        </div>
      </div>
    </div>
  );
}
