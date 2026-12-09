"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  type MotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

export interface ContainerScrollProps {
  titleComponent: string | React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export const ContainerScroll = ({
  titleComponent,
  children,
  className = "",
}: ContainerScrollProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end 72%"],
  });

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => {
      window.removeEventListener("resize", checkMobile);
    };
  }, []);

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.35,
  });

  const scaleRange: [number, number] = isMobile ? [0.9, 1] : [1.05, 1];

  const rotate = useTransform(smoothProgress, [0, 1], [20, 0]);
  const scale = useTransform(smoothProgress, [0, 1], scaleRange);
  const translate = useTransform(smoothProgress, [0, 1], [0, -45]);

  return (
    <div
      ref={containerRef}
      className={`relative flex items-center justify-center px-1 pt-2 pb-4 sm:px-4 md:pt-4 md:pb-8 ${className}`}
    >
      <div
        className="relative w-full py-2 md:py-4"
        style={{
          perspective: "1100px",
        }}
      >
        <Header translate={translate} titleComponent={titleComponent} />
        <Card rotate={rotate} translate={translate} scale={scale}>
          {children}
        </Card>
      </div>
    </div>
  );
};

export const Header = ({
  translate,
  titleComponent,
}: {
  translate: MotionValue<number>;
  titleComponent: React.ReactNode;
}) => {
  return (
    <motion.div
      style={{
        translateY: translate,
      }}
      className="mx-auto max-w-4xl text-center will-change-transform"
    >
      {titleComponent}
    </motion.div>
  );
};

export const Card = ({
  rotate,
  scale,
  translate,
  children,
}: {
  rotate: MotionValue<number>;
  scale: MotionValue<number>;
  translate: MotionValue<number>;
  children: React.ReactNode;
}) => {
  return (
    <motion.div
      style={{
        rotateX: rotate,
        scale,
        translateY: translate,
        transformOrigin: "center top",
        boxShadow:
          "0 0 #00000033, 0 14px 28px rgba(6, 28, 50, 0.20), 0 40px 52px rgba(6, 28, 50, 0.16), 0 84px 64px rgba(0, 114, 188, 0.12)",
      }}
      className="mx-auto mt-6 md:mt-10 h-[21rem] sm:h-[29rem] md:h-[36rem] lg:h-[40rem] max-w-5xl w-full rounded-[28px] border-[4px] border-[#334155] bg-[#0b192c] p-2 sm:p-3.5 md:p-4 will-change-transform"
    >
      <div className="relative h-full w-full overflow-hidden rounded-[18px] border border-white/10 bg-[#061526]">
        {children}
      </div>
    </motion.div>
  );
};
