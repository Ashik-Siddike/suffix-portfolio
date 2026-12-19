import Image from "next/image";
import SectionHeader from "./SectionHeader";
import { Marquee } from "@/components/ui/marquee";
import { clientRow1, clientRow2, ClientItem } from "@/lib/clients";

function ClientCard({ client }: { client: ClientItem }) {
  return (
    <div
      className="client-marquee-box group"
      style={{ "--accent": client.color || "#0068B5" } as React.CSSProperties}
      title={client.name}
    >
      <Image
        src={client.logo}
        alt={client.alt}
        width={140}
        height={60}
        className="client-marquee-logo"
        style={client.scale ? { transform: `scale(${client.scale})` } : undefined}
      />
    </div>
  );
}

export default function Clients() {
  return (
    <section className="clients-section" id="clients">
      {/* Ambient soft glow */}
      <div className="clients-ambient-glow" aria-hidden="true" />

      <div className="w">
        <SectionHeader
          eyebrow="Our clients"
          text="From public-sector institutions to market-defining enterprises, leading teams worldwide rely on Suffix IT's software every single day."
        >
          Trusted by <em>leading organizations</em> worldwide
        </SectionHeader>
      </div>

      {/* Dual-Direction Infinite Logo Marquee matching screenshot */}
      <div className="tech-marquee-wrapper rv-zoom" aria-label="Logos of organizations that use Suffix IT software">
        {/* Row 1 - Left to Right flow */}
        <Marquee speed={32} pauseOnHover direction="left" className="tech-marquee-lane">
          {clientRow1.map((client, idx) => (
            <ClientCard key={`row1-${client.name}-${idx}`} client={client} />
          ))}
        </Marquee>

        {/* Row 2 - Right to Left flow */}
        <Marquee speed={35} pauseOnHover direction="right" className="tech-marquee-lane">
          {clientRow2.map((client, idx) => (
            <ClientCard key={`row2-${client.name}-${idx}`} client={client} />
          ))}
        </Marquee>
      </div>
    </section>
  );
}
