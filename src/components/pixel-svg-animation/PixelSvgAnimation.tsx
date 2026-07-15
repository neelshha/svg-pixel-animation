"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { LETTER_PATHS } from "./letter-paths";

const BLOCK_SIZE = 13.8581;
const SVG_WIDTH = 1418;
const SVG_HEIGHT = 361;
const DEFAULT_RESTORE_THRESHOLD = 15;
const LOOP_HOLD_MS = 2500;

function parseBlocks(d: string) {
  const blocks: Array<{ x: number; y: number }> = [];
  const re = /M([\d.]+)\s+([\d.]+)H[\d.]+V[\d.]+H[\d.]+V[\d.]+Z/g;
  let match: RegExpExecArray | null;

  while ((match = re.exec(d)) !== null) {
    const x = match[1];
    const y = match[2];
    if (x === undefined || y === undefined) continue;
    blocks.push({ x: parseFloat(x), y: parseFloat(y) });
  }

  return blocks;
}

const ALL_BLOCKS = LETTER_PATHS.flatMap((d) => parseBlocks(d));

export type PixelSvgAnimationProps = {
  pixelColor?: string;
  ariaLabel?: string;
  restoreThreshold?: number;
  /** Replay the assemble intro on a loop (e.g. homepage preview). */
  loop?: boolean;
  className?: string;
};

export function PixelSvgAnimation({
  pixelColor,
  ariaLabel = "Pixel text animation",
  restoreThreshold = DEFAULT_RESTORE_THRESHOLD,
  loop = false,
  className,
}: PixelSvgAnimationProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const rects = Array.from(svg.querySelectorAll<SVGRectElement>("rect"));
    if (!rects.length) return;

    let hoverEnabled = false;
    let removed = 0;
    let introTween: gsap.core.Tween | null = null;
    let enableTimer: ReturnType<typeof setTimeout> | undefined;
    let loopTimer: ReturnType<typeof setTimeout> | undefined;

    const playIntro = () => {
      const shuffled = [...rects].sort(() => Math.random() - 0.5);
      gsap.set(rects, { opacity: 0 });
      hoverEnabled = false;
      removed = 0;

      const introDuration = 0.1 + rects.length * 0.004;
      introTween = gsap.to(shuffled, {
        opacity: 1,
        duration: 0.001,
        stagger: { each: 0.004, from: 0 },
        ease: "none",
        delay: 0.1,
      });

      if (enableTimer) clearTimeout(enableTimer);
      enableTimer = setTimeout(() => {
        hoverEnabled = !loop;
        if (loop) {
          loopTimer = setTimeout(playIntro, LOOP_HOLD_MS);
        }
      }, introDuration * 1000 + 100);
    };

    playIntro();

    const restore = () => {
      removed = 0;
      gsap.to(rects, {
        opacity: 1,
        duration: 0.3,
        ease: "power2.out",
        stagger: { each: 0.003, from: "random" },
      });
    };

    const handlers = loop
      ? []
      : rects.map((rect) => {
          const onMouseEnter = () => {
            if (!hoverEnabled || +rect.style.opacity === 0) return;
            gsap.to(rect, { opacity: 0, duration: 0.15, ease: "power1.in" });
            removed += 1;
            if (removed >= restoreThreshold) restore();
          };

          rect.addEventListener("mouseenter", onMouseEnter);
          return { rect, onMouseEnter };
        });

    return () => {
      introTween?.kill();
      if (enableTimer) clearTimeout(enableTimer);
      if (loopTimer) clearTimeout(loopTimer);
      gsap.killTweensOf(rects);
      handlers.forEach(({ rect, onMouseEnter }) =>
        rect.removeEventListener("mouseenter", onMouseEnter),
      );
      gsap.set(rects, { clearProps: "opacity" });
    };
  }, [restoreThreshold, loop]);

  return (
    <div className={["mx-auto overflow-x-clip", className].filter(Boolean).join(" ")}>
      <svg
        ref={svgRef}
        viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        overflow="visible"
        className="block h-auto w-full max-h-full will-change-[opacity]"
        aria-label={ariaLabel}
      >
        {ALL_BLOCKS.map((block, index) => (
          <rect
            key={index}
            x={block.x}
            y={block.y}
            width={BLOCK_SIZE}
            height={BLOCK_SIZE}
            fill={pixelColor ?? "currentColor"}
          />
        ))}
      </svg>
    </div>
  );
}
