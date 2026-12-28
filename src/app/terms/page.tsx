import { Bullets, PageShell, Section, linkClass } from "@/components/layout/page-shell";
import { pageMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Terms of Service",
  description:
    "The terms that apply to using the Pharmiq website and workspace, including clinical limits and acceptable use.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <PageShell
      eyebrow="Terms of Service"
      title="What you can expect from us, and what we expect from you."
      intro="These terms cover the Pharmiq website and the workspace you can open from it. By using them you accept these terms."
      meta={`Last updated ${SITE.lastUpdated}`}
    >
      <Section title="Who you are agreeing with">
        <p>
          {SITE.name} is operated by {SITE.company}, {SITE.location}. &quot;We&quot; and
          &quot;us&quot; mean {SITE.company}; &quot;you&quot; means the person using the site.
        </p>
      </Section>

      <Section title="What is available today">
        <p>
          The website and workspace are live and free to explore. The workspace shows a sample
          pharmacy. It does not hold your stock, and changes made in it are not saved.
        </p>
      </Section>

      <Section title="Not medical advice">
        <p>
          {SITE.name} is software for pharmacy professionals. It does not diagnose, prescribe or
          replace professional judgement. Do not use the sample data or the assistant&apos;s answers
          to make a decision about a real patient.
        </p>
      </Section>

      <Section title="Acceptable use">
        <Bullets
          items={[
            "Use the site to explore and evaluate the product.",
            "Do not enter real patient or prescription information.",
            "Do not attempt to disrupt, reverse engineer or overload the site or its infrastructure.",
            "Do not copy the design, content or code into another product without permission.",
          ]}
        />
      </Section>

      <Section title="Fees">
        <p>
          Prices shown on the site are for planned paid plans. Nothing is charged today. Paid access
          will be governed by a separate written agreement.
        </p>
      </Section>

      <Section title="Intellectual property">
        <p>
          The {SITE.name} name, design, copy and code belong to {SITE.company} or its licensors.
        </p>
      </Section>

      <Section title="Availability and liability">
        <p>
          The site is provided as is, without warranties of any kind, and may change or be withdrawn.
          To the extent the law allows, {SITE.company} is not liable for indirect or consequential
          loss arising from its use. Nothing here limits liability that cannot lawfully be limited.
        </p>
      </Section>

      <Section title="Questions">
        <p>
          Write to{" "}
          <a href={`mailto:${SITE.email}`} className={linkClass}>
            {SITE.email}
          </a>{" "}
          about these terms, or read the{" "}
          <a href="/privacy" className={linkClass}>
            privacy policy
          </a>
          .
        </p>
      </Section>
    </PageShell>
  );
}
