import type { ReactNode } from "react";
import EyebrowTitle from "@/components/ui/EyebrowTitle";

export default function SectionHeader({ eyebrow, children, text }: { eyebrow?: string; children: ReactNode; text?: string }) {
  return (
    <div className="sh section-heading rv">
      {eyebrow && <EyebrowTitle text={eyebrow} />}
      <h2>{children}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}
