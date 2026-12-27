"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import * as Accordion from "@radix-ui/react-accordion";
import { ArrowUpRight, Plus } from "lucide-react";
import { about, values } from "@/lib/about";
import styles from "@/app/about/about.styles";

const scenes = [
  { image: about.images.collaboration, line: "The right solution starts with listening.", detail: "Your workflows and priorities shape the work ahead." },
  { image: about.images.detail, line: "Care in the details. Confidence in the result.", detail: "Design, development and testing with a clear purpose." },
  { image: about.images.hero, line: "New knowledge. Practical possibilities.", detail: "Exploring technology with real business needs in mind." },
  { image: about.images.culture, line: "Delivery is the start of a partnership.", detail: "Support and improvement as your business evolves." },
];

export default function AboutValues() {
  const [active, setActive] = useState("value-0");
  const hoverTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (hoverTimerRef.current !== null) {
        window.clearTimeout(hoverTimerRef.current);
      }
    };
  }, []);

  const scheduleHover = (itemVal: string) => {
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current);
    }
    hoverTimerRef.current = window.setTimeout(() => {
      setActive(itemVal);
    }, 110);
  };

  const cancelHover = () => {
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  };
  return <div className={styles.valuesExperience}>
    <div className={styles.valueScenes} data-about-reveal="image" data-about-fx="shutter-zoom">
      {scenes.map((scene, index) => <div key={scene.image + index} className={styles.valueScene} data-active={active === `value-${index}`} aria-hidden={active !== `value-${index}`}>
        <Image src={scene.image} alt={`${scene.line} — Suffix IT office`} fill priority sizes="(max-width: 760px) 100vw, 50vw" />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-52 z-[1]"
          style={{
            background:
              "linear-gradient(to top, rgba(4, 20, 38, 0.92) 0%, rgba(4, 20, 38, 0.68) 52%, transparent 100%)",
          }}
          aria-hidden="true"
        />
        <div className={`${styles.sceneCaption} z-10 [text-shadow:0_2px_10px_rgba(0,0,0,0.9)]`}>
          <span className="!bg-[#041426]/75 backdrop-blur-md !border-white/30 !text-white shadow-md">
            {values[index].tag}
          </span>
          <h3>{scene.line}</h3>
        </div>
      </div>)}
      <span className={styles.sceneMark} aria-hidden="true"><ArrowUpRight /></span>
    </div>
    <Accordion.Root
      type="single"
      collapsible={false}
      value={active}
      onValueChange={(val) => {
        if (val) setActive(val);
      }}
      className={styles.valueList}
      data-about-stagger
      data-about-fx="slide-right"
    >
      {values.map((value, index) => {
        const itemVal = `value-${index}`;
        return (
          <Accordion.Item
            key={value.title}
            value={itemVal}
            className={styles.valueItem}
            onMouseEnter={() => scheduleHover(itemVal)}
            onMouseLeave={cancelHover}
          >
            <Accordion.Header>
              <Accordion.Trigger
                className={styles.valueTrigger}
                onFocus={() => setActive(itemVal)}
              >
                <span className={styles.valueDot} />
                <span>{value.title}</span>
                <Plus size={22} />
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className={styles.valueContent}>
              <div className={styles.valueBody}>
                <div className="md:hidden relative aspect-[16/9] w-full overflow-hidden rounded-xl mb-3">
                  <Image src={scenes[index].image} alt={scenes[index].line} fill sizes="100vw" className="object-cover" />
                </div>
                <p>{value.text}</p>
                <span>{value.tag}</span>
              </div>
            </Accordion.Content>
          </Accordion.Item>
        );
      })}
    </Accordion.Root>
  </div>;
}
