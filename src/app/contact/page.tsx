import { Details, PageShell, Section, linkClass } from "@/components/layout/page-shell";
import { pageMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Contact Pharmiq about the workspace, pricing or using it in your pharmacy: email, phone and location.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <PageShell
      eyebrow="Contact"
      title="Tell us about your pharmacy."
      intro="Questions about the workspace, planned pricing or using Pharmiq with your own stock all go to the same address."
      meta={SITE.location}
    >
      <Section title="How to reach us">
        <Details
          items={[
            { label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
            { label: "Phone", value: SITE.phone, href: `tel:${SITE.phone.replace(/\s/g, "")}` },
            { label: "Location", value: SITE.location },
            { label: "Website", value: SITE.url, href: SITE.url },
          ]}
        />
      </Section>

      <Section title="What to include">
        <p>
          The name of the pharmacy, the city, how many branches you run and how you track stock and
          expiry today. That is usually enough for us to tell you what Pharmiq can and cannot do for
          you yet.
        </p>
      </Section>

      <Section title="Please do not send patient information">
        <p>
          Email is not the place for prescriptions or patient records, and we do not need them to
          answer you. For how we handle the messages we receive, read the{" "}
          <a href="/privacy" className={linkClass}>
            privacy policy
          </a>
          . In a medical emergency, contact your local emergency service.
        </p>
      </Section>
    </PageShell>
  );
}
