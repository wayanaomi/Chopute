import Link from "next/link";
import Image from "next/image";
import { MobileMenu } from "@/components/corporate/mobile-menu";

const platforms = [
  { name: "Keren", href: "https://keren.chopute.com" },
  { name: "Leads", href: "https://leads.chopute.com" },
  { name: "Academy", href: "https://academy.chopute.com" },
];

const navigation = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Products", href: "/products" },
  { label: "Who We Serve", href: "/industries" },
  { label: "Blog / Insights", href: "/blog" },
  { label: "Contact Us", href: "/contact" },
];

export function CorporateSiteShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-white text-[#212121]">
      <header className="sticky top-0 z-50 border-b border-[#eeeeee] bg-white/95 backdrop-blur">
        <div className="mx-auto flex min-h-[92px] max-w-7xl items-center justify-between gap-5 px-5 py-3 sm:px-8">
          <Link href="/" aria-label="Chopute Labs homepage" className="shrink-0">
            <Image
              src="/brand/chopute-wordmark-transparent-v2.png"
              alt="Chopute Labs"
              width={300}
              height={98}
              priority
              className="h-12 w-auto object-contain sm:h-[68px]"
            />
          </Link>

          <nav aria-label="Main navigation" className="hidden items-center gap-1 xl:flex">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full px-3 py-2 text-sm font-medium transition hover:bg-[#fff3ea] hover:text-[#e96913]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="hidden h-11 items-center justify-center rounded-full bg-[#f4771f] px-5 text-sm font-semibold text-white transition hover:bg-[#df6412] sm:inline-flex"
            >
              Discuss a project <span className="ml-2" aria-hidden="true">↗</span>
            </Link>
            <MobileMenu />
          </div>
        </div>
      </header>

      <main>{children}</main>

      <footer className="border-t border-[#eeeeee] bg-[#fafafa]">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="inline-block">
              <Image
                src="/brand/chopute-wordmark-transparent-v2.png"
                alt="Chopute Labs"
                width={240}
                height={78}
                className="h-14 w-auto object-contain"
              />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-7 text-[#696969]">
              Technology for the energy sector. Software, intelligence,
              learning and innovation built around real industry needs.
            </p>
          </div>

          <div>
            <h2 className="font-semibold">Explore</h2>
            <div className="mt-4 flex flex-col gap-3 text-sm text-[#696969]">
              {navigation.map((item) => (
                <Link key={item.href} href={item.href} className="hover:text-[#e96913]">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-semibold">Our platforms</h2>
            <div className="mt-4 flex flex-col gap-3 text-sm text-[#696969]">
              <a href="https://misan-production.up.railway.app" target="_blank" rel="noopener noreferrer" className="hover:text-[#e96913]">MISAN ↗</a>
              <a href="https://youtu.be/4e8bjF6MZjQ" target="_blank" rel="noopener noreferrer" className="hover:text-[#e96913]">Helium Porosimeter Simulator ↗</a>
              <a
                href="https://basiraway.com"
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-pointer underline underline-offset-4 hover:text-[#e96913] transition-colors"
              >
                BasiraWay ↗
              </a>
              <a
                href="https://solardiag-one.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-pointer underline underline-offset-4 hover:text-[#e96913] transition-colors"
              >
                SolarDiag ↗
              </a>
              {platforms.map((platform) => (
                <a key={platform.name} href={platform.href} target="_blank" rel="noopener noreferrer" className="hover:text-[#e96913]">
                  {platform.name} ↗
                </a>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-semibold">Start a conversation</h2>
            <p className="mt-4 text-sm leading-7 text-[#696969]">
              Tell us about your project, your idea, or the problem you want to solve.
            </p>
            <a href="mailto:Projects@chopute.com" className="mt-3 inline-block text-sm font-semibold text-[#e96913]">
              Projects@chopute.com
            </a>
          </div>
        </div>
        <div className="border-t border-[#eeeeee] px-5 py-5">
          <div className="mx-auto flex max-w-6xl flex-col-reverse items-center justify-between gap-5 sm:flex-row">
            <div className="text-center text-xs text-[#696969] sm:text-left">
              © {new Date().getFullYear()} Chopute Labs. All rights reserved.
            </div>
            <div className="flex items-center gap-3 sm:ml-auto">
              <Image
                src="/brand/ndpc-compliance.png"
                alt="Data protection compliance badge"
                width={72}
                height={90}
                className="h-auto w-[64px] shrink-0 object-contain sm:w-[72px]"
              />
              <p className="w-[190px] text-left text-xs leading-5 text-[#696969]">
                We are compliant with the Nigeria Data Protection Regulation (NDPR).
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
