import type { Metadata } from "next";
import { CorporateSiteShell } from "@/components/corporate/corporate-site-shell";
import { CorporateCTA, CorporatePageHero } from "@/components/corporate/corporate-page-content";

export const metadata: Metadata = {
  title: "Products | Chopute Labs",
  description: "Explore software, simulation and digital learning products from Chopute Labs.",
};

const products = [
  {
    category: "Simulation and model evaluation",
    name: "MISAN",
    description: "A software simulation and model evaluation platform supporting technical analysis and computational workflows.",
    href: "https://misan-production.up.railway.app",
    action: "Explore MISAN",
  },
  {
    category: "Browser-based engineering simulator",
    name: "Helium Porosimeter Simulator",
    description: "Explore a browser-based helium porosimeter simulation and see how a porosity test can be carried out digitally.",
    href: "https://youtu.be/4e8bjF6MZjQ",
    action: "Watch the simulator",
  },
  {
    category: "Learning management software",
    name: "DM Sheffield",
    description: "A learning management software platform supporting the delivery and management of digital learning experiences.",
    href: "https://dm-sheffield-iw88.vercel.app/",
    action: "Visit DM Sheffield",
  },
];

export default function ProductsPage() {
  return (
    <CorporateSiteShell>
      <CorporatePageHero
        eyebrow="Our products"
        title="Purpose-built digital tools for practical challenges."
        description="Explore software, engineering simulation and learning platforms developed to support technical work and digital capability."
      />
      <section className="mx-auto grid max-w-7xl gap-6 px-5 py-16 sm:px-8 sm:py-20 md:grid-cols-2 lg:grid-cols-3">
        {products.map((product, index) => (
          <article key={product.name} className="flex min-h-[310px] flex-col border border-[#e9e9e9] p-7 transition hover:-translate-y-1 hover:border-[#f4771f]">
            <span className="text-sm font-bold text-[#e96913]">{String(index + 1).padStart(2, "0")}</span>
            <p className="mt-7 text-xs font-bold uppercase tracking-wider text-[#777]">{product.category}</p>
            <h2 className="mt-3 text-2xl font-semibold">{product.name}</h2>
            <p className="mt-4 flex-1 text-sm leading-7 text-[#65696a]">{product.description}</p>
            <a href={product.href} target="_blank" rel="noopener noreferrer" className="mt-7 text-sm font-bold text-[#e96913]">
              {product.action} ↗
            </a>
          </article>
        ))}
      </section>
      <CorporateCTA />
    </CorporateSiteShell>
  );
}
