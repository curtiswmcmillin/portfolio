import { Mail, ChevronDown } from "lucide-react";
import { LinkedInIcon, UpworkIcon } from "@/components/icons";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[100dvh] flex-col items-center justify-center px-6 text-center"
    >
      <div className="animate-fade-in space-y-6">
        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
          Curtis McMillin
        </h1>
        <p className="text-xl text-muted-foreground sm:text-2xl">
          Senior Full-Stack Software Engineer
        </p>
        <p className="mx-auto max-w-xl font-mono text-sm text-muted-foreground">
          .NET · Angular · React · Azure · AWS · AI Integration
        </p>
        <p className="mx-auto max-w-xl text-base text-muted-foreground/80">
          30+ years building and running production systems end to end —
          from enterprise platforms and live sports scoring to AI-powered
          web and native iOS apps.
        </p>
        <p className="mx-auto max-w-xl text-sm font-medium">
          <span
            className="mr-2 inline-block size-2 rounded-full bg-emerald-500 align-middle"
            aria-hidden="true"
          />
          Available now for remote C2C contract or full-time roles
        </p>

        <div className="flex items-center justify-center gap-3 pt-2">
          <Button
            variant="ghost"
            size="icon"
            render={
              <a
                href="https://linkedin.com/in/curtismcmillin"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              />
            }
          >
            <LinkedInIcon className="size-5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            render={
              <a
                href="https://www.upwork.com/freelancers/curtiswmcmillin"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Upwork"
              />
            }
          >
            <UpworkIcon className="size-5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            render={
              <a
                href="mailto:curtis@cloud-first-consulting.com"
                aria-label="Email"
              />
            }
          >
            <Mail className="size-5" />
          </Button>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
          <Button
            size="lg"
            render={<a href="mailto:curtis@cloud-first-consulting.com" />}
          >
            <Mail className="size-4" data-icon="inline-start" />
            Get in touch
          </Button>
          <Button variant="outline" size="lg" render={<a href="#work" />}>
            Selected Work
            <ChevronDown className="size-4" data-icon="inline-end" />
          </Button>
        </div>
      </div>

      <div className="absolute bottom-8 animate-bounce">
        <ChevronDown className="size-5 text-muted-foreground/50" />
      </div>
    </section>
  );
}
