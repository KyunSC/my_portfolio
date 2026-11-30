import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import HeroAnimations from "@/components/HeroAnimations";
import LazyTerminalBio from "@/components/LazyTerminalBio";
import F1Car from "@/components/F1Car";
import F1IntroCar from "@/components/F1IntroCar";
import WeatherGreeting from "@/components/WeatherGreeting";
import WeatherProvider from "@/components/WeatherProvider";

export default function HeroSection() {
  return (
    <WeatherProvider>
      <section id="portfolio-hero" className="relative mb-12 overflow-x-clip pt-8">
        <div className="hero-glow" aria-hidden="true" />

        <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
          {/* Left: server-rendered text with CSS entrance animations */}
          <div>
            <div className="hero-fade-up hero-fade-up-1 flex items-center gap-2 mb-4">
              <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
              <span className="text-sm font-mono text-muted-foreground">available for work</span>
            </div>

            <div className="f1-name-stage relative mb-6">
              <F1IntroCar />
              <h1 className="f1-name hero-fade-up hero-fade-up-2 text-5xl font-bold tracking-tight md:text-7xl">
                Sunny Chen
              </h1>
            </div>

            <p className="hero-fade-up hero-fade-up-3 mb-8 text-xl text-muted-foreground md:text-2xl">
              Software Developer
            </p>

            <div className="hero-fade-up hero-fade-up-3 mb-20 text-lg leading-relaxed text-muted-foreground relative">
              <p>I like building.</p>
              <div className="absolute top-full left-0 w-full">
                <WeatherGreeting />
              </div>
            </div>

            <div className="hero-fade-up hero-fade-up-4">
              <HeroAnimations>
                <Button asChild>
                  <a href="#contact">
                    <Mail size={16} />
                    Get in Touch
                  </a>
                </Button>
                <Button variant="outline" asChild>
                  <a href="#projects">
                    View Projects
                  </a>
                </Button>
              </HeroAnimations>
            </div>
          </div>

          {/* Right: lazy terminal — swapped for the F1 car under the F1 theme */}
          <div className="hero-fade-in hero-fade-in-delay min-w-0 f1-swap">
            <div className="f1-terminal">
              <LazyTerminalBio />
            </div>
            <F1Car className="f1-car-view" />
          </div>
        </div>
      </section>
    </WeatherProvider>
  );
}
