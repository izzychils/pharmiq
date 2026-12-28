import type { ReactNode } from "react";
import Link from "next/link";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

const LINKS = [
  { label: "About", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Contact", href: "/contact" },
  { label: "Company Verification", href: "/verify" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
];

export const linkClass =
  "font-semibold text-mint-300 underline decoration-mint-500/40 underline-offset-2 transition-colors hover:text-mint-200";

/** Shared layout for the company pages: about, products, contact, verify and legal. */
export function PageShell({
  eyebrow,
  title,
  intro,
  meta,
  children,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  meta?: string;
  children: ReactNode;
}) {
  return (
    <div className="ambient min-h-dvh">
      <SiteHeader />
      <main className="mx-auto w-full max-w-[1200px] px-5 pt-14 sm:px-8 sm:pt-20">
        <p className="mono-label !text-mint-300/80">{eyebrow}</p>
        <h1 className="mt-5 max-w-3xl text-[clamp(2rem,4.4vw,3.3rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-bone">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-[14.5px] leading-relaxed text-fog">{intro}</p>
        {meta ? <p className="mt-4 text-[12px] text-fog-dim">{meta}</p> : null}

        <div className="mt-12 grid gap-8 lg:grid-cols-[180px_minmax(0,1fr)]">
          <nav aria-label="Company pages" className="hidden lg:block">
            <ul className="space-y-1">
              {LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="flex min-h-9 items-center text-[13px] text-fog-dim transition-colors hover:text-mint-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <article className="min-w-0 space-y-9 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 text-[13.5px] leading-relaxed text-fog sm:p-9">
            {children}
          </article>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="text-[17px] font-semibold tracking-tight text-bone">{title}</h2>
      <div className="mt-3 space-y-3">{children}</div>
    </section>
  );
}

export function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5">
          <span className="mt-2 size-1 shrink-0 rounded-full bg-mint-400" aria-hidden />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function Details({ items }: { items: { label: string; value: string; href?: string }[] }) {
  return (
    <dl className="grid gap-3 sm:grid-cols-2">
      {items.map((item) => (
        <div key={item.label} className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-4">
          <dt className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-fog-dim">
            {item.label}
          </dt>
          <dd className="mt-1.5 break-words text-[13.5px] font-semibold text-bone">
            {item.href ? (
              <a href={item.href} className="transition-colors hover:text-mint-300">
                {item.value}
              </a>
            ) : (
              item.value
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
