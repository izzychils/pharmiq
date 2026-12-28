import { Bullets, PageShell, Section, linkClass } from "@/components/layout/page-shell";
import { pageMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How Pharmiq handles information. The live workspace uses a sample pharmacy and does not collect patient or stock records.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <PageShell
      eyebrow="Privacy Policy"
      title="No patient records are collected here."
      intro="The live Pharmiq workspace is filled with a sample pharmacy. This page explains what that means and what happens when you contact us."
      meta={`Last updated ${SITE.lastUpdated}`}
    >
      <Section title="Who we are">
        <p>
          {SITE.name} is based in {SITE.location}. For any privacy question, or to ask that something
          be removed, write to{" "}
          <a href={`mailto:${SITE.email}`} className={linkClass}>
            {SITE.email}
          </a>
          .
        </p>
      </Section>

      <Section title="The workspace">
        <p>
          The medicines, batches, prescriptions and people shown in the workspace are samples. What
          you type or click there is not saved or sent to us, and it resets when you reload the page.
          The sign-in and sign-up forms open the same sample workspace and do not store what you
          enter.
        </p>
      </Section>

      <Section title="What we do not collect">
        <Bullets
          items={[
            "No patient, prescription or stock records.",
            "No passwords or account details.",
            "No payment or card details.",
            "No analytics, advertising identifiers or tracking pixels.",
          ]}
        />
      </Section>

      <Section title="What we do receive">
        <p>
          If you email or call us, we receive what you choose to share and use it to answer you. Our
          hosting provider processes technical details such as your IP address to deliver the site
          and keep it secure.
        </p>
      </Section>

      <Section title="If this changes">
        <p>
          Before {SITE.name} accepts real pharmacy or patient records, this page will state what is
          stored, why it is needed, who can see it, how it is protected, how long it is kept and how
          to ask for it to be corrected or deleted.
        </p>
      </Section>
    </PageShell>
  );
}
