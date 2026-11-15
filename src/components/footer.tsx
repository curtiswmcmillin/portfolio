import { Mail } from "lucide-react";
import { LinkedInIcon, UpworkIcon } from "@/components/icons";

export function Footer() {
  return (
    <footer id="contact" className="scroll-mt-16 border-t px-6 py-12">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-4 text-center">
        <p className="text-sm font-medium">
          Available for remote C2C contract or full-time roles
        </p>
        <div className="flex items-center gap-4">
          <a
            href="mailto:curtis@cloud-first-consulting.com"
            className="text-muted-foreground transition-colors hover:text-foreground"
            aria-label="Email"
          >
            <Mail className="size-5" />
          </a>
          <a
            href="https://linkedin.com/in/curtismcmillin"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground transition-colors hover:text-foreground"
            aria-label="LinkedIn"
          >
            <LinkedInIcon className="size-5" />
          </a>
          <a
            href="https://www.upwork.com/freelancers/curtiswmcmillin"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground transition-colors hover:text-foreground"
            aria-label="Upwork"
          >
            <UpworkIcon className="size-5" />
          </a>
        </div>
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Curtis McMillin · CloudFirst Consulting LLC. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
