import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { ThemeToggle } from "@/components/theme-toggle";
import { ScrollObserver } from "@/components/scroll-observer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://cloud-first-consulting.com"),
  title: "Curtis McMillin — Senior Full-Stack Software Engineer",
  description:
    "Senior full-stack software engineer and architect (.NET, Angular, React, Azure, AWS) with 30+ years of experience and AI integration in production. Clients include NASA, PwC, Bain & Company, and the LPGA. Available for remote C2C or full-time roles.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Curtis McMillin — Senior Full-Stack Software Engineer",
    description:
      "Senior full-stack engineer and architect: .NET, Angular, React, Azure, AWS, and AI integration. Available for remote C2C or full-time roles.",
    url: "https://cloud-first-consulting.com",
    siteName: "Curtis McMillin",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Curtis McMillin — Senior Full-Stack Software Engineer",
    description:
      "Senior full-stack engineer and architect: .NET, Angular, React, Azure, AWS, and AI integration. Available for remote C2C or full-time roles.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-dvh antialiased">
        <ThemeProvider>
          <header className="fixed top-0 right-0 left-0 z-50 flex items-center justify-end gap-1 p-4 text-sm">
            <nav
              aria-label="Sections"
              className="flex items-center gap-1 rounded-full bg-background/70 px-2 backdrop-blur"
            >
              <a href="#about" className="rounded-full px-3 py-1.5 text-muted-foreground transition-colors hover:text-foreground">About</a>
              <a href="#work" className="rounded-full px-3 py-1.5 text-muted-foreground transition-colors hover:text-foreground">Work</a>
              <a href="#projects" className="rounded-full px-3 py-1.5 text-muted-foreground transition-colors hover:text-foreground">Products</a>
              <a href="#contact" className="rounded-full px-3 py-1.5 text-muted-foreground transition-colors hover:text-foreground">Contact</a>
            </nav>
            <ThemeToggle />
          </header>
          <ScrollObserver />
          <main className="flex flex-col">{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
