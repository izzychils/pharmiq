import Link from "next/link";
import { Bullets, PageShell, Section, linkClass } from "@/components/layout/page-shell";
import { pageMetadata } from "@/lib/metadata";
import { liveProducts, plannedFeatures } from "@/lib/products";

export const metadata = pageMetadata({
  title: "Products",
  description:
    "What Pharmiq includes: inventory, expiry and FEFO, the prescription queue, the reorder planner and the assistant, and what is planned next.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <PageShell
      eyebrow="Products"
      title="Five tools that read the same shelf."
      intro="Every part of Pharmiq works from the same stock and batch records. Each one is live now in a workspace filled with a sample pharmacy."
      meta="Live now. Free to explore, no account needed."
    >
      <div className="grid gap-3 sm:grid-cols-2">
        {liveProducts.map((product) => (
          <div
            key={product.name}
            className="flex flex-col rounded-xl border border-white/[0.08] bg-white/[0.03] p-5"
          >
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-fog-dim">
              {product.audience}
            </p>
            <h2 className="mt-1.5 text-[16px] font-semibold tracking-tight text-bone">
              {product.name}
            </h2>
            <p className="mt-2 flex-1 text-[13px] leading-relaxed text-fog">{product.copy}</p>
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {product.points.map((point) => (
                <li
                  key={point}
                  className="rounded-full border border-white/[0.08] px-2.5 py-1 text-[11px] text-fog"
                >
                  {point}
                </li>
              ))}
            </ul>
            <Link href={product.href} className={`mt-4 self-start text-[12.5px] ${linkClass}`}>
              Open {product.name.toLowerCase()}
            </Link>
          </div>
        ))}
      </div>

      <Section title="Planned, not yet available">
        <Bullets items={plannedFeatures} />
      </Section>

      <Section title="Who Pharmiq serves">
        <p>
          Community pharmacies and small groups: superintendent pharmacists, counter staff,
          purchasing and owners who want one accurate view of what is on the shelf.
        </p>
      </Section>

      <p>
        Want to talk about your pharmacy?{" "}
        <Link href="/contact" className={linkClass}>
          Contact us
        </Link>
        .
      </p>
    </PageShell>
  );
}
