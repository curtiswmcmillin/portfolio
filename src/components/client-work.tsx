import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";

interface CaseStudy {
  client: string;
  title: string;
  period: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

const caseStudies: CaseStudy[] = [
  {
    client: "SiteTraxx",
    title: "Construction workforce tracking platform",
    period: "2026–present",
    summary:
      "Modernizing and extending a construction-site workforce platform, where badge scans at on-site kiosks become clock events, labor hours, and safety and compliance reporting.",
    highlights: [
      "Designed and shipped a data warehouse with an Azure Functions nightly load, monitoring, and a staged rollout runbook, powering new dashboard tiles and a multi-site dashboard",
      "Made every report emailable through scheduled subscriptions with branded PDF and HTML output, rolled out site by site and verified with Playwright UAT suites",
      "Upgraded the stack to .NET 10, Angular 22, and PrimeNG 21, and fixed query timeouts and slow list screens along the way",
    ],
    stack: ["C# / .NET", "Angular", "SQL Server", "Azure Functions", "Playwright"],
  },
  {
    client: "Madison CRES",
    title: "Cost segregation platform",
    period: "2021–2026",
    summary:
      "Replaced a monolithic, hard-to-share Excel workbook with a distributed web application and API on Azure, and served as the sole engineer for more than five years.",
    highlights: [
      "Study turnaround cut from days to minutes, so the firm processes far more studies with the same headcount — roughly 10,000–15,000 a year",
      "NPV calculations, IRS asset classification logic, and integrations with Dynamics 365 and Box",
      "Azure AI Foundry and OpenAI integrations; full lifecycle ownership from requirements to security and operations",
    ],
    stack: ["React", "C# / .NET", "SQL Server", "Azure", "Azure AI Foundry"],
  },
  {
    client: "LPGA",
    title: "Live tournament scoring platform",
    period: "2018–19 and 2024–26",
    summary:
      "Led the ground-up redesign and rebuild of the platform that runs live scoring for about 25 LPGA events a year, from architecture through production.",
    highlights: [
      "Live shot-by-shot scoring, entered by walking scorers on handheld devices, flowing to LED leaderboards and television broadcasts including Golf Channel and ESPN",
      "Loosely coupled, event-driven, cloud-first architecture that makes integration with other systems far easier",
      "Invited back for a 27-month second engagement after an earlier 2018–19 project building a statistics kiosk for the media",
    ],
    stack: [".NET", "Angular", "SQL Server", "AWS"],
  },
];

export function ClientWork() {
  return (
    <section id="work" className="scroll-mt-16 px-6 py-24">
      <div className="mx-auto max-w-4xl space-y-10">
        <div className="animate-on-scroll text-center">
          <h2 className="text-3xl font-bold tracking-tight">Selected Work</h2>
          <p className="mt-2 text-muted-foreground">
            Client engagements delivered through CloudFirst Consulting.
          </p>
        </div>

        <div className="grid gap-6">
          {caseStudies.map((study) => (
            <Card
              key={study.client}
              className="animate-on-scroll transition-shadow hover:shadow-lg"
            >
              <CardHeader>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <CardTitle className="text-xl font-bold">
                    {study.client}
                  </CardTitle>
                  <span className="text-sm text-muted-foreground">
                    {study.period}
                  </span>
                </div>
                <CardDescription className="text-sm">
                  {study.title}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  {study.summary}
                </p>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  {study.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-2">
                      <span className="mt-2 block size-1 shrink-0 rounded-full bg-foreground/40" />
                      {highlight}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-1.5">
                  {study.stack.map((tech) => (
                    <Badge key={tech} variant="outline" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
