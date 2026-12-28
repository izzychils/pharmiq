import Link from "next/link";
import { Bullets, Details, PageShell, Section, linkClass } from "@/components/layout/page-shell";
import { pageMetadata } from "@/lib/metadata";
import { liveProducts, plannedFeatures } from "@/lib/products";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Company Verification",
  description:
    "Official company information for Pharmiq: name, website, business email, location, products and current development stage.",
  path: "/verify",
});

const details = [
  { label: "Company name", value: SITE.company },
  ...(SITE.registrationNumber
    ? [{ label: "Registration number", value: SITE.registrationNumber }]
    : []),
  { label: "Product", value: `${SITE.name}, pharmacy operations software` },
  { label: "Official website", value: SITE.url, href: SITE.url },
  { label: "Business email", value: SITE.email, href: `mailto:${SITE.email}` },
  { label: "Location", value: SITE.location },
  {
    label: "Development stage",
    value: "Live to explore with a sample pharmacy. Using your own stock is planned.",
  },
  { label: "Price", value: "Free to explore" },
];

export default function VerifyPage() {
  return (
    <PageShell
      eyebrow="Company Verification"
      title="Official Pharmiq company information."
      intro="Use this page to confirm who Pharmiq is, how to reach us, what the product does and which parts of it are live today."
      meta={`Last updated ${SITE.lastUpdated}`}
    >
      <Section title="Company details">
        <Details items={details} />
      </Section>

      <Section title="What Pharmiq does">
        <p>
          Pharmiq is pharmacy operations software: stock, batches, expiry, prescriptions and reorders
          in one workspace. It is used in a web browser at{" "}
          <a href={SITE.url} className={linkClass}>
            {SITE.url}
          </a>
          , with nothing to install. The{" "}
          <Link href="/dashboard" className={linkClass}>
            live workspace
          </Link>{" "}
          is filled with a sample pharmacy.
        </p>
      </Section>

      <Section title="Live today, with sample data">
        <Bullets items={liveProducts.map((product) => `${product.name}: ${product.copy}`)} />
      </Section>

      <Section title="Planned, not yet available">
        <Bullets items={plannedFeatures} />
      </Section>

      <Section title="How to confirm you are dealing with Pharmiq">
        <Bullets
          items={[
            `The official website is ${SITE.url}. The address without www redirects to it.`,
            `The official business email is ${SITE.email}, on the same domain as the website.`,
            "To check a message or an offer that uses our name, write to that address and ask us to confirm it.",
          ]}
        />
      </Section>

      <p>
        <Link href="/about" className={linkClass}>
          Read about Pharmiq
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
