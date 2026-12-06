import Link from "next/link";
import { ArrowUpRight, Code2, Focus, Headphones, Layers3, MapPin, MessagesSquare } from "lucide-react";
import { strengths } from "@/lib/about";
import styles from "@/app/about/about.styles";

const details = [
  { category: "Engineering", icon: Code2, iconBg: "from-[#0284c7] to-[#0072bc]", tintBg: "from-[#ffffff] via-[#f4f9ff] to-[#e7f2fd]", href: "/#services", link: "Explore our expertise" },
  { category: "Your business, first", icon: Focus, iconBg: "from-[#0072bc] to-[#004e89]", tintBg: "from-[#ffffff] via-[#f2f8ff] to-[#e4effc]", href: "/#products", link: "Explore our products" },
  { category: "A clear way forward", icon: MessagesSquare, iconBg: "from-[#0ea5e9] to-[#0284c7]", tintBg: "from-[#ffffff] via-[#f4faff] to-[#e5f4fd]", href: "/contact", link: "Discuss your requirements" },
  { category: "Beyond delivery", icon: Headphones, iconBg: "from-[#0284c7] to-[#0369a1]", tintBg: "from-[#ffffff] via-[#f4f9ff] to-[#e7f2fd]", href: "/contact", link: "Talk about support" },
  { category: "Connected technology", icon: Layers3, iconBg: "from-[#3b82f6] to-[#1d4ed8]", tintBg: "from-[#ffffff] via-[#f3f7ff] to-[#e5edfd]", href: "/#services", link: "Discover our services" },
  { category: "Local roots. Wider outlook.", icon: MapPin, iconBg: "from-[#0ea5e9] to-[#0072bc]", tintBg: "from-[#ffffff] via-[#f4f9ff] to-[#e7f2fd]", href: "/contact", link: "Meet your technology partner" },
];

export default function AboutWhySuffix() {
  return (
    <section id="why-suffix" className="bg-[#f4f9ff] border-y border-[#e2eef8]" aria-labelledby="why-suffix-title">
      <div className={styles.container}>
        <div className="mb-8 grid gap-4 lg:mb-10 lg:grid-cols-[1.35fr_1fr] lg:items-end lg:gap-12" data-about-reveal="heading">
          <div>
            <span className={styles.eyebrow}><i /> Why Suffix IT</span>
            <h2 id="why-suffix-title" className="mt-4 max-w-[780px] !text-[36px] sm:!text-[46px] lg:!text-[58px] !font-bold !leading-[1.08] !tracking-[-1.8px] text-[#062b43]">Built on expertise.<br />Driven by <em>your needs.</em></h2>
          </div>
          <p className="max-w-[440px] text-sm md:text-[15.5px] leading-[1.8] text-[#526b80]">Software that fits your operations. Expertise across the systems you depend on. A team that stays involved as your business grows.</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" data-about-stagger>
          {strengths.map((item, index) => {
            const detail = details[index];
            const Icon = detail.icon;
            return (
              <article
                key={item.title}
                className={`group relative flex flex-col justify-between rounded-2xl border border-[#0072bc]/15 bg-gradient-to-br ${detail.tintBg} p-6 md:p-7 shadow-[0_14px_34px_-14px_rgba(0,114,188,0.14)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#0072bc]/40 hover:shadow-[0_24px_48px_-14px_rgba(0,114,188,0.22)]`}
              >
                <div>
                  <div className="mb-5 flex items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#0072bc]/15 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0072bc] shadow-2xs">
                      <span className="size-1.5 shrink-0 rounded-full bg-[#0072bc]" />
                      {detail.category}
                    </span>
                    <span className={`flex size-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${detail.iconBg} text-white shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3`}>
                      <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
                    </span>
                  </div>
                  <h3 className="text-[20px] md:text-[22px] font-bold leading-[1.28] tracking-[-0.4px] text-[#062b43] group-hover:text-[#004e89] transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-3 mb-6 text-[14.5px] md:text-[15px] leading-[1.75] text-[#28354a] font-medium">
                    {item.text}
                  </p>
                </div>
                <div className="pt-4 border-t border-[#0072bc]/10">
                  <Link
                    href={detail.href}
                    className="inline-flex items-center gap-2 text-xs font-bold text-[#0072bc] transition-colors hover:text-[#004e89] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0072bc]"
                  >
                    <span>{detail.link}</span>
                    <ArrowUpRight size={15} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
