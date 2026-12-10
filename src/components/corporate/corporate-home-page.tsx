"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { MobileMenu } from "@/components/corporate/mobile-menu";

const slides = [
  {
    kind: "photo",
    eyebrow: "Technology for energy",
    title: "Technology built for the energy sector.",
    description:
      "From field operations to the boardroom, we build the software, intelligence and skills that help energy companies work safer, decide faster and grow with confidence.",
    image:
      "https://images.unsplash.com/photo-1516937941344-00b4e0337589?auto=format&fit=crop&w=2200&q=85",
    position: "center",
  },
  {
    kind: "products",
    eyebrow: "The Chopute ecosystem",
    title: "One ecosystem. Multiple ways to move industry forward.",
    description:
      "A growing collection of digital platforms and specialist tools built across the Chopute ecosystem.",
    image: "",
    position: "center",
  },
  {
    kind: "photo",
    eyebrow: "Engineering meets intelligence",
    title: "Turning complex energy challenges into practical solutions.",
    description:
      "We bring engineering thinking, digital technology and applied innovation together to solve problems across the energy value chain.",
    image:
      "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=2200&q=85",
    position: "center",
  },
  {
    kind: "photo",
    eyebrow: "Built for what comes next",
    title: "Better decisions. Smarter operations. Stronger capabilities.",
    description:
      "We help organisations connect their people, processes and technology to create meaningful progress.",
    image:
      "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=2200&q=85",
    position: "center",
  },
];

const services = [
  {
    number: "01",
    title: "Energy Services",
    description:
      "Technology-enabled solutions that support energy operations, engineering workflows, simulation and better asset decisions.",
    detail: "Explore energy solutions",
  },
  {
    number: "02",
    title: "Digital Services",
    description:
      "Software engineering, data intelligence, artificial intelligence and automation designed around real operational needs.",
    detail: "Explore digital solutions",
  },
  {
    number: "03",
    title: "Learning Services",
    description:
      "Technical education, professional development and digital learning platforms that build practical industry capabilities.",
    detail: "Explore learning solutions",
  },
  {
    number: "04",
    title: "Innovation Services",
    description:
      "Turning ideas into viable products and ventures through research, technology development and strategic support.",
    detail: "Explore innovation",
  },
];

const audiences = [
  {
    number: "01",
    title: "Oil and Gas Operators",
    description:
      "Technology and digital capabilities that support asset understanding, engineering workflows and operational decisions.",
  },
  {
    number: "02",
    title: "Government Agencies and Regulators",
    description:
      "A technology partner for delivering strategic energy and local-capacity goals.",
  },
  {
    number: "03",
    title: "Startups and Venture Capitalists",
    description:
      "Technology development and innovation support to help ideas become useful, scalable ventures.",
  },
  {
    number: "04",
    title: "Process and Manufacturing Companies",
    description:
      "Digital systems and intelligent solutions that help organisations understand and improve their processes.",
  },
  {
    number: "05",
    title: "Individuals and Corporate Entities",
    description:
      "Learning, technical development and digital solutions for people and organisations.",
  },
];

const principles = [
  {
    number: "01",
    title: "Operations first",
    description:
      "We start with processes, people and risks, not technology looking for a use.",
  },
  {
    number: "02",
    title: "Built for the field, not just the demo",
    description:
      "Our focus is on solutions designed to hold up in real operating conditions.",
  },
  {
    number: "03",
    title: "Context-aware",
    description:
      "We build around regulatory, infrastructure and workforce realities, wherever organisations operate.",
  },
];

const products = [
  {
    category: "Simulation and model evaluation",
    number: "01",
    title: "MISAN",
    description:
      "A software simulation and model evaluation platform supporting technical analysis and computational workflows.",
    href: "https://misan-production.up.railway.app",
    link: "Explore MISAN",
    external: true,
  },
  {
    category: "Browser-based engineering simulator",
    number: "02",
    title: "Helium Porosimeter Simulator",
    description:
      "Explore a browser-based helium porosimeter simulation and see how a porosity test can be carried out digitally.",
    href: "https://youtu.be/4e8bjF6MZjQ",
    link: "Watch the simulator",
    external: true,
  },
  {
    category: "Learning and exam preparation",
    number: "03",
    title: "BasiraWay",
    description:
      "A gamified learning platform designed to support structured exam preparation and interactive learning.",
    href: "https://basiraway.com",
    link: "Explore BasiraWay",
    external: true,
  },
  {
    category: "Solar PV diagnostics and decision support",
    number: "04",
    title: "SolarDiag",
    description:
      "An explainable, Prolog-based expert system for industrial solar PV inverter fault diagnosis and corrective-maintenance planning. It is an advisory tool; qualified personnel must verify its findings.",
    href: "https://solardiag-one.vercel.app/",
    link: "Explore SolarDiag",
    external: true,
  },
  {
    category: "Business lead generation",
    number: "05",
    title: "Chopute Leads",
    description:
      "A business lead-generation platform.",
    href: "https://leads.chopute.com",
    link: "Explore Chopute Leads",
    external: true,
  },
];

const heroShowcaseProducts = [
  {
    category: "Simulation and model evaluation",
    title: "MISAN",
    logo: "/brand/products/misan.png",
  },
  {
    category: "Learning and exam preparation",
    title: "BasiraWay",
    logo: "/brand/products/basiraway.svg",
  },
  {
    category: "Solar PV fault diagnosis",
    title: "SolarDiag",
    logo: "/brand/products/solardiag.svg",
  },
  {
    category: "AI opportunity intelligence",
    title: "Keren",
    logo: "/brand/products/keren.png",
  },
  {
    category: "Business lead generation",
    title: "Chopute Leads",
    logo: "/brand/products/chopute-leads.png",
  },
];

const ecosystem = [
  "Oil and Gas",
  "Energy and Power",
  "Engineering",
  "Process Industries",
  "Manufacturing",
  "Research and Academia",
  "Government",
  "Technology Ventures",
];

const serviceImages = [
  "https://images.unsplash.com/photo-1516937941344-00b4e0337589?auto=format&fit=crop&w=1100&q=85",
  "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1100&q=85",
  "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1100&q=85",
  "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1100&q=85",
];

const industryLogos = [
  { name: "NNPC Limited", domain: "nnpcgroup.com" },
  { name: "Seplat Energy", domain: "seplatenergy.com" },
  { name: "Nigeria LNG", domain: "nigerialng.com" },
  { name: "Oando", domain: "oandoplc.com" },
  { name: "First E&P", domain: "first-ep.com" },
  { name: "Shell", domain: "shell.com" },
  { name: "Chevron", domain: "chevron.com" },
  { name: "ExxonMobil", domain: "exxonmobil.com" },
  { name: "TotalEnergies", domain: "totalenergies.com" },
  { name: "Halliburton", domain: "halliburton.com" },
];

export function CorporateHomePage() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [motionAllowed, setMotionAllowed] = useState(false);
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const stored = window.localStorage.getItem("chopute-energy-hero-slide");
      const previous = stored === null ? -1 : Number(stored);
      const next = Number.isInteger(previous)
        ? (previous + 1) % slides.length
        : 0;

      setActiveSlide(next);
      setMotionAllowed(
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      );
      setInitialized(true);
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (!initialized) return;

    window.localStorage.setItem(
      "chopute-energy-hero-slide",
      String(activeSlide),
    );
  }, [activeSlide, initialized]);

  useEffect(() => {
    if (!motionAllowed) return;

    const interval = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 7000);

    return () => window.clearInterval(interval);
  }, [motionAllowed]);

  const slide = slides[activeSlide];

  return (
    <div className="min-h-screen bg-white text-[#202020]">
      <header className="sticky top-0 z-50 border-b border-black/5 bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex h-[88px] max-w-[1400px] items-center justify-between px-5 sm:px-8">
          <Link href="/" aria-label="Chopute homepage" className="shrink-0">
            <Image
              src="/brand/chopute-wordmark-transparent-v2.png"
              alt="Chopute"
              width={260}
              height={85}
              priority
              className="h-12 w-auto object-contain sm:h-16"
            />
          </Link>

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {[
              ["About", "#about"],
              ["Services", "#services"],
              ["Products", "#products"],
              ["Who we serve", "#who-we-serve"],
              ["Insights", "/blog"],
            ].map(([label, href]) => (
              <Link
                key={label}
                href={href}
                className="rounded-full px-4 py-3 text-sm font-medium text-[#343434] transition hover:bg-[#fff3ea] hover:text-[#e96913]"
              >
                {label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden h-11 items-center justify-center rounded-full bg-[#f4771f] px-5 text-sm font-semibold text-white transition hover:bg-[#df6412] sm:inline-flex"
            >
              Contact us <span className="ml-2">↗</span>
            </a>
            <MobileMenu />
          </div>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section className="relative isolate min-h-[650px] overflow-hidden bg-[#171b1d] text-white lg:min-h-[730px]">
          {slides.map((item, index) => (
            <div
              key={item.title}
              aria-hidden="true"
              className={`absolute inset-0 -z-20 bg-cover bg-center transition-opacity duration-1000 ${
                activeSlide === index ? "opacity-100" : "opacity-0"
              }`}
              style={{
                backgroundImage: item.image ? `url("${item.image}")` : "none",
                backgroundPosition: item.position,
              }}
            />
          ))}

          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#101719]/95 via-[#101719]/75 to-[#101719]/25" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#101719]/70 via-transparent to-black/10" />

          <div className="mx-auto flex min-h-[650px] max-w-[1400px] flex-col justify-center px-5 py-24 sm:px-8 lg:min-h-[730px]">
            {slide.kind === "products" ? (
              <div className="grid w-full items-center gap-8 lg:grid-cols-[0.82fr_1.18fr]">
                <div className="relative z-10 max-w-xl">
                  <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-[#f4771f]">
                    <span className="h-px w-10 bg-[#f4771f]" />
                    {slide.eyebrow}
                  </p>
                  <h1 className="mt-7 text-4xl font-semibold leading-[1.08] tracking-[-0.05em] sm:text-5xl lg:text-[58px]">
                    {slide.title}
                  </h1>
                  <p className="mt-6 max-w-lg text-base leading-8 text-white/75 sm:text-lg">
                    {slide.description}
                  </p>
                  <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
                    Five projects. One ecosystem.
                  </p>
                </div>

                <div className="hero-folder-scene" aria-hidden="true">
                  <div className="hero-folder-glow" />
                  <div className="hero-folder-shadow" />

                  {heroShowcaseProducts.map((product, index) => (
                    <div
                      key={product.title}
                      className={`hero-product-card hero-product-card-${index + 1}`}
                    >
                      <div className="hero-product-logo-wrap">
                        {product.logo ? (
                          <Image
                            src={product.logo}
                            alt={`${product.title} logo`}
                            width={64}
                            height={64}
                            className="hero-product-logo"
                          />
                        ) : (
                          <span
                            className="text-xs font-bold tracking-tight text-white"
                            aria-label={`${product.title} project`}
                          >
                            SD
                          </span>
                        )}
                      </div>
                      <div className="hero-product-copy">

                        <span className="hero-product-title">{product.title}</span>
                        <span className="hero-product-category">{product.category}</span>
                      </div>
                    </div>
                  ))}

                  <div className="hero-folder">
                    <div className="hero-folder-back">
                      <span>CHOPUTE</span>
                    </div>
                    <div className="hero-folder-pocket">
                      <span>OUR DIGITAL ECOSYSTEM</span>
                    </div>
                    <div className="hero-folder-front">
                      <span className="hero-folder-mark">C.</span>
                      <span>CHOPUTE</span>
                      <span className="hero-folder-front-caption">TECHNOLOGY · ENGINEERING · INNOVATION</span>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="max-w-4xl">
              <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-[#ff9a51]">
                <span className="h-px w-10 bg-[#f4771f]" />
                {slide.eyebrow}
              </p>

              <h1
                key={slide.title}
                className="mt-8 max-w-4xl text-5xl font-semibold leading-[1.06] tracking-[-0.055em] sm:text-6xl lg:text-[76px]"
              >
                {slide.title}
              </h1>

              <p className="mt-8 max-w-2xl text-base leading-8 text-white/80 sm:text-lg sm:leading-9">
                {slide.description}
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <a
                  href="#services"
                  className="inline-flex h-14 items-center justify-center rounded-full bg-[#f4771f] px-8 text-sm font-semibold text-white transition hover:bg-[#e96913]"
                >
                  Explore our services <span className="ml-3">↗</span>
                </a>
                <a
                  href="#about"
                  className="inline-flex h-14 items-center justify-center rounded-full border border-white/50 px-8 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10"
                >
                  Discover Chopute
                </a>
              </div>
              </div>
            )}

            <div className="mt-16 flex items-center gap-3">
              {slides.map((item, index) => (
                <button
                  key={item.title}
                  type="button"
                  aria-label={`Show banner ${index + 1}`}
                  aria-pressed={activeSlide === index}
                  onClick={() => setActiveSlide(index)}
                  className={`h-1.5 rounded-full transition-all ${
                    activeSlide === index
                      ? "w-12 bg-[#f4771f]"
                      : "w-6 bg-white/50 hover:bg-white"
                  }`}
                />
              ))}
              <span className="ml-3 text-xs tracking-widest text-white/65">
                0{activeSlide + 1} / 0{slides.length}
              </span>
              <button
                type="button"
                onClick={() =>
                  setActiveSlide((current) => (current + 1) % slides.length)
                }
                className="ml-3 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/40 text-white transition hover:bg-white/15"
                aria-label="Next banner"
              >
                →
              </button>
            </div>
          </div>

          <div className="absolute bottom-0 right-0 hidden h-2 w-1/3 bg-[#f4771f] lg:block" />
        </section>

        {/* INTRODUCTION */}
        <section id="about" className="bg-white">
          <div className="mx-auto grid max-w-[1300px] gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24 lg:py-32">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#e96913]">
                About Chopute
              </p>
              <h2 className="mt-6 text-4xl font-semibold leading-tight tracking-[-0.045em] sm:text-5xl">
                Technology that understands the work.
              </h2>
            </div>
            <div>
              <p className="text-lg leading-9 text-[#5c6265]">
                Chopute is a technology group building software, AI, training
                and ventures for oil and gas, power and energy businesses.
                From field operations to the boardroom, we bring technology
                closer to the realities of the industries we serve.
              </p>
              <a
                href="/about"
                className="mt-8 inline-flex items-center gap-3 text-sm font-bold text-[#e96913] hover:text-[#b94d08]"
              >
                More about Chopute <span>↗</span>
              </a>
            </div>
          </div>
        </section>


{/* WHO WE SERVE */}
        <section id="who-we-serve" className="bg-white">
          <div className="mx-auto max-w-[1300px] px-5 py-24 sm:px-8 lg:py-28">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#e96913]">
                Who we serve
              </p>
              <h2 className="mt-5 text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">
                Built for the organisations that power economies.
              </h2>
              <p className="mt-5 text-base leading-8 text-[#65696a]">
                Our products and services are tailored to the needs of
                organisations and people working across different industries.
              </p>
            </div>

            <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {audiences.map((audience) => (
                <article
                  key={audience.number}
                  className="group min-h-[245px] border border-[#e8e7e3] bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-[#f4771f] hover:shadow-lg hover:shadow-black/[0.04] sm:p-8"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold tracking-[0.18em] text-[#e96913]">
                      {audience.number}
                    </span>
                    <span className="text-xl text-[#c3c3bf] transition group-hover:translate-x-1 group-hover:text-[#f4771f]">
                      ↗
                    </span>
                  </div>
                  <h3 className="mt-8 text-xl font-semibold leading-snug">
                    {audience.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-[#666b6c]">
                    {audience.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>


        {/* INDUSTRY LEADERS MARQUEE */}
        <section
          aria-label="Industry leaders across the energy ecosystem"
          className="overflow-hidden border-y border-[#e9e8e5] bg-[#f7f6f3] py-16 sm:py-20"
        >
          <div className="mx-auto max-w-[1300px] px-5 sm:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#e96913]">
                The industry landscape
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-[#202020] sm:text-4xl">
                Industry Leaders Across the Energy Ecosystem
              </h2>
            </div>
          </div>

          <div className="relative mt-12 overflow-hidden">
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#f7f6f3] to-transparent sm:w-28" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#f7f6f3] to-transparent sm:w-28" />

            <div className="flex w-max animate-[marquee_42s_linear_infinite] items-center hover:[animation-play-state:paused] motion-reduce:animate-none">
              {[...industryLogos, ...industryLogos].map((logo, index) => (
                <div
                  key={`${logo.name}-${index}`}
                  className="mx-5 flex h-20 w-auto min-w-40 shrink-0 items-center justify-center gap-3 px-3 sm:mx-8 sm:min-w-44"
                >
                  <Image
                    src={`https://www.google.com/s2/favicons?domain=${logo.domain}&sz=128`}
                    alt={`${logo.name} logo`}
                    width={64}
                    height={64}
                    unoptimized
                    className="h-10 w-10 shrink-0 object-contain"
                  />
                  <span className="ml-3 text-sm font-semibold text-[#343a3b]">
                    {logo.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </section>
{/* SERVICES */}
        <section id="services" className="bg-[#f6f6f4]">
          <div className="mx-auto max-w-[1300px] px-5 py-24 sm:px-8 lg:py-28">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#e96913]">
                Our services
              </p>
              <h2 className="mt-5 text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">
                Explore tools and capabilities for moving your business forward.
              </h2>
              <p className="mt-5 text-base leading-8 text-[#65696a]">
                Our services cut across technology, energy, learning and
                innovation. Each is shaped around the work that needs to be done.
              </p>
            </div>

            <div className="mt-14 grid gap-5 sm:grid-cols-2">
              {services.map((service) => (
                <article
                  key={service.number}
                  className="group overflow-hidden border border-[#e5e4e1] bg-white transition duration-300 hover:-translate-y-1 hover:border-[#f4771f]"
                >
                  <div className="relative h-56 overflow-hidden bg-[#20282b]">
                    <Image
                      src={serviceImages[Number(service.number) - 1]}
                      alt={`${service.title} at work`}
                      fill
                      unoptimized
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
                      className="object-cover transition duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
                    <span className="absolute bottom-5 left-6 text-sm font-bold text-white">
                      {service.number}
                    </span>
                  </div>
                  <div className="flex min-h-[245px] flex-col p-7 sm:p-8">
                    <h3 className="text-2xl font-semibold tracking-tight">
                      {service.title}
                    </h3>
                    <p className="mt-4 flex-1 text-sm leading-7 text-[#666b6c]">
                      {service.description}
                    </p>
                    <Link
                      href="/services"
                      className="mt-7 inline-flex items-center text-sm font-bold text-[#e96913]"
                    >
                      {service.detail} <span className="ml-2">→</span>
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* FEATURED INDUSTRIAL BANNER */}
        <section className="relative isolate min-h-[430px] overflow-hidden bg-[#172023]">
          <Image
            src="https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=2200&q=85"
            alt="Energy infrastructure"
            fill
            unoptimized
            sizes="100vw"
            className="absolute inset-0 -z-20 object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#101719]/95 via-[#101719]/70 to-[#101719]/20" />
          <div className="mx-auto flex min-h-[430px] max-w-[1300px] items-center px-5 py-20 sm:px-8">
            <div className="max-w-3xl text-white">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#ff9a51]">
                Built around real industry needs
              </p>
              <h2 className="mt-6 text-4xl font-semibold leading-tight tracking-[-0.045em] sm:text-6xl">
                Engineering insight. Digital capability. Practical impact.
              </h2>
              <p className="mt-6 max-w-2xl text-base leading-8 text-white/75">
                We bring technology and industry understanding together to
                support better decisions, stronger operations and new possibilities.
              </p>
              <Link
                href="/contact"
                className="mt-8 inline-flex h-12 items-center rounded-full bg-[#f4771f] px-7 text-sm font-bold text-white transition hover:bg-[#df6412]"
              >
                Work with Chopute <span className="ml-3">↗</span>
              </Link>
            </div>
          </div>
        </section>
{/* PRODUCTS */}
        <section id="products" className="bg-[#171c1e] text-white">
          <div className="mx-auto max-w-[1300px] px-5 py-24 sm:px-8 lg:py-28">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#ff9a51]">
                Our flagship products
              </p>
              <h2 className="mt-5 text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">
                Explore our innovative products.
              </h2>
              <p className="mt-5 text-base leading-8 text-white/65">
                Purposeful digital platforms and technical tools designed to
                support learning, analysis and practical problem-solving.
              </p>
            </div>

            <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {products.map((product) => (
                <article
                  key={product.number}
                  className="flex min-h-[340px] flex-col border border-white/15 bg-white/[0.04] p-8 transition hover:border-[#f4771f]/80 hover:bg-white/[0.07]"
                >
                  <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#ff9a51]">
                    {product.category}
                  </p>
                  <h3 className="mt-8 text-2xl font-semibold">
                    {product.title}
                  </h3>
                  <p className="mt-5 flex-1 text-sm leading-7 text-white/65">
                    {product.description}
                  </p>
                  {product.href && (
                    <a
                      href={product.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-8 inline-flex items-center text-sm font-bold text-white transition hover:text-[#ff9a51]"
                    >
                      {product.link} <span className="ml-2">↗</span>
                    </a>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>


{/* WHY CHOPUTE */}
        <section className="bg-white">
          <div className="mx-auto max-w-[1300px] px-5 py-24 sm:px-8 lg:py-28">
            <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#e96913]">
                  Why Chopute
                </p>
                <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-[-0.045em] sm:text-5xl">
                  Technology that understands the realities of your industry.
                </h2>
                <p className="mt-6 text-base leading-8 text-[#65696a]">
                  We believe useful technology starts with understanding the
                  environment in which it must work.
                </p>
              </div>

              <div className="divide-y divide-[#e8e8e5] border-y border-[#e8e8e5]">
                {principles.map((principle) => (
                  <article
                    key={principle.number}
                    className="grid gap-4 py-8 sm:grid-cols-[70px_1fr]"
                  >
                    <span className="text-sm font-bold text-[#e96913]">
                      {principle.number}
                    </span>
                    <div>
                      <h3 className="text-xl font-semibold">
                        {principle.title}
                      </h3>
                      <p className="mt-3 text-sm leading-7 text-[#65696a]">
                        {principle.description}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>


{/* CONTACT */}
        <section id="contact" className="bg-[#f4771f] text-white">
          <div className="mx-auto flex max-w-[1300px] flex-col gap-10 px-5 py-20 sm:px-8 lg:flex-row lg:items-end lg:justify-between lg:py-24">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-white/75">
                Start a conversation
              </p>
              <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-[-0.045em] sm:text-6xl">
                Co-create, innovate and move the energy sector forward.
              </h2>
              <p className="mt-6 max-w-2xl text-base leading-8 text-white/85">
                Tell us about your organisation, your technical challenge or
                the opportunity you want to explore. Let&apos;s work out what is possible.
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
              <a
                href="mailto:Projects@chopute.com?subject=Chopute%20Energy%20Sector%20Enquiry"
                className="inline-flex h-14 items-center justify-center rounded-full bg-white px-7 text-sm font-bold text-[#252525] transition hover:bg-[#202020] hover:text-white"
              >
                Contact Chopute <span className="ml-3">↗</span>
              </a>
              <a
                href="https://wa.me/2348075608147"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-14 items-center justify-center rounded-full border border-white/60 px-7 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>


{/* FOOTER */}
      <footer className="bg-[#151a1c] text-white">
        <div className="mx-auto grid max-w-[1300px] gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.8fr_1fr]">
          <div>
            <Link
              href="/"
              aria-label="Chopute homepage"
              className="inline-flex items-center"
            >
              <Image
                src="/brand/chopute-wordmark-transparent-v2.png"
                alt="Chopute"
                width={300}
                height={85}
                className="h-12 w-auto object-contain"
              />
            </Link>
            <p className="mt-6 max-w-xs text-sm leading-7 text-white/55">
              Technology for the energy sector. Software, intelligence,
              learning and innovation built around real industry needs.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold">Explore</h2>
            <div className="mt-6 flex flex-col gap-4 text-sm text-white/60">
              <Link href="/about" className="hover:text-[#ff9a51]">About us</Link>
              <a href="#services" className="hover:text-[#ff9a51]">Services</a>
              <a href="#who-we-serve" className="hover:text-[#ff9a51]">Who we serve</a>
              <Link href="/blog" className="hover:text-[#ff9a51]">Insights</Link>
              <Link href="/contact" className="hover:text-[#ff9a51]">Contact</Link>
            </div>
          </div>

          <div>
            <h2 className="text-sm font-semibold">Our platforms</h2>
            <div className="mt-6 flex flex-col gap-4 text-sm text-white/60">
              <a href="https://misan-production.up.railway.app" target="_blank" rel="noopener noreferrer" className="hover:text-[#ff9a51]">MISAN ↗</a>
              <a href="https://youtu.be/4e8bjF6MZjQ" target="_blank" rel="noopener noreferrer" className="hover:text-[#ff9a51]">Helium Porosimeter Simulator ↗</a>
              <a
                href="https://basiraway.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#ff9a51] transition-colors"
              >
                BasiraWay ↗
              </a>
              <a
                href="https://solardiag-one.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#ff9a51] transition-colors"
              >
                SolarDiag ↗
              </a>
              <a href="https://keren.chopute.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#ff9a51]">Keren ↗</a>
              <a href="https://leads.chopute.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#ff9a51]">Chopute Leads ↗</a>
            </div>
          </div>

          <div>
            <h2 className="text-sm font-semibold">Get in touch</h2>
            <p className="mt-6 text-sm leading-7 text-white/55">
              Have a project, technical challenge or collaboration in mind?
              We&apos;d like to hear from you.
            </p>
            <a
              href="mailto:Projects@chopute.com"
              className="mt-5 inline-block text-sm font-semibold text-[#ff9a51] hover:text-white"
            >
              Projects@chopute.com
            </a>
            <a
              href="https://wa.me/2348075608147"
              className="mt-3 block text-sm text-white/60 hover:text-white"
            >
              WhatsApp ↗
            </a>
          </div>
        </div>

        <div className="border-t border-white/10 px-5 py-6">
          <div className="mx-auto flex max-w-6xl flex-col-reverse items-center justify-between gap-5 sm:flex-row">
            <div className="text-center text-xs text-white/45 sm:text-left">
              © {new Date().getFullYear()} Chopute. All rights reserved.
            </div>
            <div className="flex items-center gap-3 sm:ml-auto">
              <Image
                src="/brand/ndpc-compliance.png"
                alt="Data protection compliance badge"
                width={72}
                height={90}
                className="h-auto w-[64px] shrink-0 object-contain sm:w-[72px]"
              />
              <p className="w-[190px] text-left text-xs leading-5 text-white/70">
                We are compliant with the Nigeria Data Protection Regulation (NDPR).
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
