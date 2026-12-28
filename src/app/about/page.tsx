import Link from "next/link";
import { Bullets, PageShell, Section, linkClass } from "@/components/layout/page-shell";
import { pageMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata({
  title: "About",
  description:
    "Pharmiq is pharmacy operations software: stock, batches, expiry, prescriptions and reorders in one workspace.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <PageShell
      eyebrow="About"
      title="Pharmacy stock, expiry and dispensing in one calm workspace."
      intro="Pharmiq is software for community pharmacies. It brings stock, batches, expiry dates, prescriptions and reorders together, so the person at the counter can see what is on the shelf and what needs attention first."
      meta={`${SITE.location}. Live now with a sample pharmacy.`}
    >
      <Section title="What Pharmiq does">
        <p>
          Medicines are tracked by batch, not only by name. Each batch carries its expiry date and
          cost, so the workspace can rank stock by what expires first and show how much value is at
          risk. The same figures feed the reorder planner and the prescription queue.
        </p>
        <p>
          An assistant answers common stock and safety questions with the record or reference behind
          each answer. It does not diagnose or prescribe: every clinical decision stays with the
          pharmacist.
        </p>
      </Section>

      <Section title="Who it is for">
        <Bullets
          items={[
            "Community pharmacies that count expired stock too late.",
            "Superintendent pharmacists who want one view of stock, expiry and prescriptions.",
            "Owners of more than one branch who compare spreadsheets today.",
          ]}
        />
      </Section>

      <Section title="Where the product is today">
        <p>
          The website and an interactive workspace are live and free to explore. The workspace is
          filled with a sample pharmacy, so nothing you do in it is saved and no patient information
          is collected. Using Pharmiq with your own stock is planned and is not available yet.
        </p>
      </Section>

      <p>
        <Link href="/dashboard" className={linkClass}>
          Open the workspace
        </Link>
        ,{" "}
        <Link href="/products" className={linkClass}>
          see the products
        </Link>{" "}
        or{" "}
        <Link href="/contact" className={linkClass}>
          contact us
        </Link>
        .
      </p>
    </PageShell>
  );
}
