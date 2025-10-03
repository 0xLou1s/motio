import AnimatedShinyText from "@motio/ui/components/animations/animated-shiny-text";
import { Button } from "@motio/ui/components/button";

export default function HeroSection() {
  return (
    <div className="h-[70vh] flex flex-col items-center justify-center gap-6">
      <AnimatedShinyText className="text-xs lg:text-md text-brand">
        Motion without end — data in perpetual flow
      </AnimatedShinyText>
      <h1 className="text-3xl lg:text-6xl text-center px-2">
        Index and stream blockchain data <br />{" "}
        <span className="text-brand">in continuous motion</span>
      </h1>
      <p className="max-w-2xl text-center mb-8">
        Motio empowers developers and engineers to capture, query, and visualize
        on-chain data in real time, without end.
      </p>
      <div className="flex justify-center gap-4 mb-10">
        <Button>Start indexing</Button>
        <Button variant="outline">View docs</Button>
      </div>
      <p className="text-muted-foreground text-sm">
        Innovative indexing solution by the{" "}
        <span className="text-md font-semibold">community</span>
      </p>
    </div>
  );
}
