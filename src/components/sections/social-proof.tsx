import { Boxes, Camera, Upload, Users } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui";

const STEPS = [
  {
    icon: Upload,
    step: "01",
    title: "Bring your stock in",
    copy: "Planned: upload a CSV and Pharmiq will map medicines, strengths and batches, and flag anything ambiguous for review.",
  },
  {
    icon: Boxes,
    step: "02",
    title: "Set your thresholds",
    copy: "Reorder points, branches, suppliers and FEFO rules. Sensible defaults are already in place for a typical community pharmacy.",
  },
  {
    icon: Users,
    step: "03",
    title: "Put the counter on it",
    copy: "Staff dispense from the queue. Every pick updates the batch, the expiry queue and the reorder forecast at once.",
  },
  {
    icon: Camera,
    step: "04",
    title: "Watch the losses fall",
    copy: "Expiry risk, stock-outs and cover days become a Monday morning list instead of a month-end surprise.",
  },
];

export function Workflow() {
  return (
    <section id="workflow" className="relative border-y border-white/[0.06] bg-black/20">
      <div className="mx-auto w-full max-w-[1200px] px-5 py-24 sm:px-8 sm:py-28">
        <Reveal>
          <SectionHeading
            eyebrow="How it will work in your pharmacy"
            title={
              <>
                Four steps from your shelf
                <br className="hidden sm:block" /> to a <span className="display-italic">system</span>.
              </>
            }
            subtitle="You can explore every screen today with a sample pharmacy. Bringing in your own stock is planned next."
          />
        </Reveal>

        <div className="relative mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
          <div
            aria-hidden
            className="absolute left-0 right-0 top-[26px] hidden h-px bg-[linear-gradient(90deg,transparent,rgba(61,220,151,0.35),rgba(61,220,151,0.35),transparent)] lg:block"
          />
          {STEPS.map((step, index) => (
            <Reveal key={step.step} delay={index * 80} className="relative">
              <div className="relative z-10 flex size-[52px] items-center justify-center rounded-2xl border border-mint-500/20 bg-[#07120e]">
                <step.icon className="size-5 text-mint-400" aria-hidden />
              </div>
              <p className="mt-5 font-mono text-[10px] tracking-[0.18em] text-mint-300/60">
                {step.step}
              </p>
              <h3 className="mt-1.5 text-[15px] font-semibold text-bone">{step.title}</h3>
              <p className="mt-2 text-[12.5px] leading-relaxed text-fog-dim">{step.copy}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
