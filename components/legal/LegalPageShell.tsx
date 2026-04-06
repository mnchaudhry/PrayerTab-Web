import type { ReactNode } from "react";
import Link from "next/link";
import { MarketingFooter } from "@/components/site/MarketingFooter";
import { MarketingNav } from "@/components/site/MarketingNav";

type LegalSection = {
  title: string;
  content: ReactNode;
};

type LegalPageShellProps = {
  label: string;
  title: string;
  intro: string;
  sections: LegalSection[];
  updated: string;
};

export function LegalPageShell({ label, title, intro, sections, updated }: LegalPageShellProps) {
  return (
    <>
      <MarketingNav />
      <main className="legal-main">
        <section className="legal-hero">
          <div className="marketing-shell">
            <span className="legal-kicker">{label}</span>
            <h1>{title}</h1>
            <p>{intro}</p>
            <div className="legal-meta">Last updated: {updated}</div>
          </div>
        </section>

        <section className="legal-content-wrap">
          <div className="marketing-shell legal-content-grid">
            {sections.map((section) => (
              <article key={section.title} className="legal-block">
                <h2>{section.title}</h2>
                <div className="legal-block-content">{section.content}</div>
              </article>
            ))}
          </div>

          <div className="marketing-shell legal-nav-row">
            <Link href="/">Back to Home</Link>
            <div>
              <Link href="/privacy">Privacy</Link>
              <Link href="/terms">Terms</Link>
            </div>
          </div>
        </section>
      </main>
      <MarketingFooter />
    </>
  );
}
