import type { ReactNode } from "react";
import EyebrowTitle from "@/components/ui/EyebrowTitle";

export default function SectionHeader({
  eyebrow,
  children,
  text,
  headingClassName,
}: {
  eyebrow?: string;
  children: ReactNode;
  text?: string;
  headingClassName?: string;
}) {
  return (
    <div className="sh section-heading rv">
      {eyebrow && <EyebrowTitle text={eyebrow} />}
      <h2 className={headingClassName}>{children}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}
