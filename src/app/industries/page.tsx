import type { Metadata } from "next";
import { CorporateSiteShell } from "@/components/corporate/corporate-site-shell";
import { CorporateCTA, CorporatePageHero } from "@/components/corporate/corporate-page-content";

export const metadata: Metadata = {
  title: "Who We Serve | Chopute Labs",
  description: "Discover the organisations and professionals Chopute supports across energy, engineering and technology.",
};

const audiences = [
  {
    title: "Oil and Gas Operators",
    description: "Technology and digital capabilities that support asset understanding, engineering workflows and operational decisions.",
  },
  {
    title: "Government Agencies and Regulators",
    description: "Technology support for strategic energy objectives, institutional processes and local-capacity development.",
  },
  {
    title: "Startups and Venture Capitalists",
    description: "Technology development and innovation support to help ideas become useful, scalable ventures.",
  },
  {
    title: "Process and Manufacturing Companies",
    description: "Digital systems and intelligent solutions that help organisations understand and improve their processes.",
  },
  {
    title: "Individuals and Corporate Entities",
    description: "Learning, technical development and digital solutions for people and organisations.",
  },
];

export default function IndustriesPage() {
  return (
    <CorporateSiteShell>
      <CorporatePageHero
        eyebrow="Who we serve"
        title="Built around the people and organisations moving industries forward."
        description="We support organisations and professionals working across energy, engineering, manufacturing, technology and learning."
      />
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {audiences.map((audience, index) => (
            <article key={audience.title} className="min-h-[230px] border border-[#e9e9e9] p-7 transition hover:-translate-y-1 hover:border-[#f4771f]">
              <span className="text-sm font-bold text-[#e96913]">{String(index + 1).padStart(2, "0")}</span>
              <h2 className="mt-6 text-xl font-semibold">{audience.title}</h2>
              <p className="mt-3 text-sm leading-7 text-[#65696a]">{audience.description}</p>
            </article>
          ))}
        </div>
      </section>
      <CorporateCTA />
    </CorporateSiteShell>
  );
}
