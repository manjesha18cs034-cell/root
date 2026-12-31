import type { ReactNode } from "react";
import { useRouterState } from "@tanstack/react-router";
import { ContactBand } from "./ContactBand";
import { FloatingButtons } from "./FloatingButtons";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

export function PublicLayout({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const isContactPage = pathname === "/contact" || pathname === "/contact/";

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">{children}</main>
      {!isContactPage && <ContactBand />}
      <SiteFooter />
      <FloatingButtons />
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
}) {
  return (
    <section className="bg-ink py-14 text-ink-foreground">
      <div className="container-page">
        <p className="eyebrow text-accent">{eyebrow}</p>
        <h1 className="mt-3 text-4xl font-bold uppercase sm:text-5xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-ink-foreground/75">{subtitle}</p>
      </div>
    </section>
  );
}