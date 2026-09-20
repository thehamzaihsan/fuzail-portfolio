"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface GooeyTextProps {
  texts: string[];
  morphTime?: number;
  cooldownTime?: number;
  className?: string;
  textClassName?: string;
}

export function GooeyText({
  texts,
  morphTime = 1,
  cooldownTime = 0.25,
  className,
  textClassName
}: GooeyTextProps) {
  const text1Ref = React.useRef<HTMLSpanElement>(null);
  const text2Ref = React.useRef<HTMLSpanElement>(null);

  React.useEffect(() => {
    let textIndex = texts.length - 1;
    let time = new Date();
    let morph = 0;
    let cooldown = cooldownTime;

    const setMorph = (fraction: number) => {
      if (text1Ref.current && text2Ref.current) {
        const nextFraction = Math.max(fraction, 0.001);
        const blur2 = Math.min(1.5 / nextFraction - 1.5, 6);
        text2Ref.current.style.filter = `blur(${blur2}px)`;
        text2Ref.current.style.opacity = `${Math.pow(nextFraction, 0.7) * 100}%`;

        const prevFraction = Math.max(1 - fraction, 0.001);
        const blur1 = Math.min(1.5 / prevFraction - 1.5, 6);
        text1Ref.current.style.filter = `blur(${blur1}px)`;
        text1Ref.current.style.opacity = `${Math.pow(prevFraction, 0.7) * 100}%`;
      }
    };

    const doCooldown = () => {
      morph = 0;
      if (text1Ref.current && text2Ref.current) {
        text2Ref.current.style.filter = "";
        text2Ref.current.style.opacity = "100%";
        text1Ref.current.style.filter = "";
        text1Ref.current.style.opacity = "0%";
      }
    };

    const doMorph = () => {
      morph -= cooldown;
      cooldown = 0;
      let fraction = morph / morphTime;

      if (fraction > 1) {
        cooldown = cooldownTime;
        fraction = 1;
      }

      setMorph(fraction);
    };

    function animate() {
      requestAnimationFrame(animate);
      const newTime = new Date();
      const shouldIncrementIndex = cooldown > 0;
      const dt = (newTime.getTime() - time.getTime()) / 1000;
      time = newTime;

      cooldown -= dt;

      if (cooldown <= 0) {
        if (shouldIncrementIndex) {
          textIndex = (textIndex + 1) % texts.length;
          if (text1Ref.current && text2Ref.current) {
            text1Ref.current.textContent = texts[textIndex % texts.length];
            text2Ref.current.textContent = texts[(textIndex + 1) % texts.length];
          }
        }
        doMorph();
      } else {
        doCooldown();
      }
    }

    animate();

    return () => {
      // Cleanup function if needed
    };
  }, [texts, morphTime, cooldownTime]);

  return (
    <div className={cn("relative mx-auto", className)}>
      <svg className="absolute h-0 w-0" aria-hidden="true" focusable="false">
        <defs>
          <filter id="threshold">
            <feColorMatrix
              in="SourceGraphic"
              type="matrix"
              values="1 0 0 0 0
                      0 1 0 0 0
                      0 0 1 0 0
                      0 0 0 255 -185"
            />
          </filter>
        </defs>
      </svg>

      <div className="filter-[url(#threshold)] flex h-full w-full items-center justify-center">
        <span
          ref={text1Ref}
          className={cn(
            "absolute left-1/2 top-1/2 inline-block -translate-x-1/2 -translate-y-1/2 select-none whitespace-nowrap text-center subpixel-antialiased will-change-[filter,opacity]",
            "text-foreground",
            textClassName
          )}
          style={{
            WebkitFontSmoothing: 'subpixel-antialiased',
            MozOsxFontSmoothing: 'grayscale',
            transform: 'translate(-50%, -50%) translateZ(0)',
          }}
        />
        <span
          ref={text2Ref}
          className={cn(
            "absolute left-1/2 top-1/2 inline-block -translate-x-1/2 -translate-y-1/2 select-none whitespace-nowrap text-center subpixel-antialiased will-change-[filter,opacity]",
            "text-foreground",
            textClassName
          )}
          style={{
            WebkitFontSmoothing: 'subpixel-antialiased',
            MozOsxFontSmoothing: 'grayscale',
            transform: 'translate(-50%, -50%) translateZ(0)',
          }}
        />
      </div>
    </div>
  );
}
