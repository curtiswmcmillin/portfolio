import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";

const skillCategories = [
  {
    label: "Languages & Frameworks",
    skills: [
      "C# / .NET",
      "TypeScript",
      "Angular",
      "React",
      "Next.js",
      "JavaScript",
      "Swift / SwiftUI",
      "Tailwind CSS",
    ],
  },
  {
    label: "Cloud & Infrastructure",
    skills: [
      "Azure",
      "AWS",
      "Vercel",
      "Docker",
      "Azure AI Foundry",
    ],
  },
  {
    label: "Data",
    skills: [
      "SQL Server",
      "PostgreSQL",
      "Supabase",
      "Entity Framework",
      "MySQL",
      "Oracle",
      "Elasticsearch",
    ],
  },
  {
    label: "AI",
    skills: [
      "LLM integration (Claude, OpenAI, Azure OpenAI)",
      "Vision / OCR",
      "Claude Code",
      "Codex",
      "Cursor",
      "MCP",
    ],
  },
  {
    label: "Integrations",
    skills: [
      "Stripe",
      "RevenueCat",
      "Dynamics 365",
      "Box",
      "Twilio",
      "SendGrid",
      "Resend",
    ],
  },
  {
    label: "DevOps & Testing",
    skills: [
      "GitHub Actions",
      "Azure DevOps",
      "Vitest",
      "Playwright",
    ],
  },
  {
    label: "Practices",
    skills: [
      "Solution architecture",
      "Legacy modernization",
      "Real-time systems",
      "API design",
      "Scrum",
    ],
  },
];

const certifications = [
  "Certified ScrumMaster (CSM)",
  "Azure Fundamentals",
  "Azure Data Fundamentals",
  "Microsoft Certified Professional (C#)",
  "AWS Certified Cloud Practitioner",
];

const clients = ["NASA", "PwC", "Bain & Company", "LPGA", "Devon Energy"];
const earlierClients = ["Microsoft", "Avanade", "Siemens", "Allstate"];

const stats = [
  { value: "30+", label: "years building production software" },
  { value: "9,000+", label: "hours on Upwork" },
  { value: "100%", label: "Job Success Score" },
  { value: "Top-Rated Plus", label: "on Upwork" },
];

export function About() {
  return (
    <section id="about" className="scroll-mt-16 px-6 py-24">
      <div className="mx-auto max-w-4xl space-y-12">
        <div className="animate-on-scroll space-y-4 text-center">
          <h2 className="text-3xl font-bold tracking-tight">About</h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Senior full-stack engineer and architect with 30+ years of
            experience building and running production systems end to end —
            requirements through deployment and operations — across .NET/C#,
            TypeScript, Angular, React, Azure, and AWS. I work independently
            through CloudFirst Consulting LLC and have been on Upwork since
            2018.
          </p>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            I take on greenfield builds, rescue troubled codebases, and scale
            platforms that have outgrown their first architecture. I ship AI
            features into production apps and work in an AI-accelerated
            workflow (Claude, Codex), including my own native iOS products
            with real AI features.
          </p>
        </div>

        <div className="animate-on-scroll grid grid-cols-2 gap-4 text-center sm:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="space-y-1">
              <div className="text-2xl font-bold tracking-tight">
                {stat.value}
              </div>
              <div className="text-xs text-muted-foreground">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        <div className="animate-on-scroll space-y-3">
          <h3 className="text-center text-sm font-medium text-muted-foreground">
            Clients &amp; Employers
          </h3>
          <div className="flex flex-wrap justify-center gap-2">
            {clients.map((client) => (
              <Badge key={client} variant="outline">
                {client}
              </Badge>
            ))}
          </div>
          <p className="pt-2 text-center text-xs text-muted-foreground">
            Earlier
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {earlierClients.map((client) => (
              <Badge key={client} variant="outline" className="opacity-80">
                {client}
              </Badge>
            ))}
          </div>
        </div>

        <div className="animate-on-scroll space-y-6">
          {skillCategories.map((category) => (
            <div key={category.label} className="space-y-2">
              <h3 className="text-sm font-medium text-muted-foreground">
                {category.label}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <Badge key={skill} variant="secondary">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="animate-on-scroll space-y-2">
          <h3 className="text-sm font-medium text-muted-foreground">
            Certifications
          </h3>
          <div className="flex flex-wrap gap-2">
            {certifications.map((cert) => (
              <Badge key={cert} variant="secondary">
                {cert}
              </Badge>
            ))}
          </div>
        </div>

        <div className="animate-on-scroll flex justify-center">
          <Button
            variant="outline"
            size="lg"
            render={<a href="https://drive.google.com/file/d/12ezno__-a7-L7lg2IU-unUzmKMoOMAhN/view?usp=sharing" target="_blank" rel="noopener noreferrer" />}
          >
            <ExternalLink className="size-4" data-icon="inline-start" />
            View Resume
          </Button>
        </div>
      </div>
    </section>
  );
}
