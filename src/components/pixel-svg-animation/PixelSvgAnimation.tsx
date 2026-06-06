"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { LETTER_PATHS } from "./letter-paths";

const BLOCK_SIZE = 13.8581;
const SVG_WIDTH = 1418;
const SVG_HEIGHT = 361;
const DEFAULT_PIXEL_COLOR = "#181818";
const DEFAULT_RESTORE_THRESHOLD = 15;

function parseBlocks(d: string) {
  const blocks: Array<{ x: number; y: number }> = [];
  const re = /M([\d.]+)\s+([\d.]+)H[\d.]+V[\d.]+H[\d.]+V[\d.]+Z/g;
  let match: RegExpExecArray | null;

  while ((match = re.exec(d)) !== null) {
    blocks.push({ x: parseFloat(match[1]), y: parseFloat(match[2]) });
  }

  return blocks;
}

const ALL_BLOCKS = LETTER_PATHS.flatMap((d) => parseBlocks(d));

export type PixelSvgAnimationProps = {
  pixelColor?: string;
  ariaLabel?: string;
  restoreThreshold?: number;
  className?: string;
};

export function PixelSvgAnimation({
  pixelColor = DEFAULT_PIXEL_COLOR,
  ariaLabel = "Pixel text animation",
  restoreThreshold = DEFAULT_RESTORE_THRESHOLD,
  className,
}: PixelSvgAnimationProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const rects = Array.from(svg.querySelectorAll<SVGRectElement>("rect"));
    if (!rects.length) return;

    const shuffled = [...rects].sort(() => Math.random() - 0.5);
    gsap.set(rects, { opacity: 0 });

    const introDuration = 0.1 + rects.length * 0.004;
    const introTween = gsap.to(shuffled, {
      opacity: 1,
      duration: 0.001,
      stagger: { each: 0.004, from: 0 },
      ease: "none",
      delay: 0.1,
    });

    let hoverEnabled = false;
    let removed = 0;

    const enableTimer = setTimeout(() => {
      hoverEnabled = true;
    }, introDuration * 1000 + 100);

    const restore = () => {
      removed = 0;
      gsap.to(rects, {
        opacity: 1,
        duration: 0.3,
        ease: "power2.out",
        stagger: { each: 0.003, from: "random" },
      });
    };

    const handlers = rects.map((rect) => {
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
      introTween.kill();
      clearTimeout(enableTimer);
      gsap.killTweensOf(rects);
      handlers.forEach(({ rect, onMouseEnter }) =>
        rect.removeEventListener("mouseenter", onMouseEnter),
      );
      gsap.set(rects, { clearProps: "opacity" });
    };
  }, [restoreThreshold]);

  return (
    <div className={["mx-auto overflow-x-clip", className].filter(Boolean).join(" ")}>
      <svg
        ref={svgRef}
        viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        overflow="visible"
        className="block h-auto w-full"
        aria-label={ariaLabel}
      >
        {ALL_BLOCKS.map((block, index) => (
          <rect
            key={index}
            x={block.x}
            y={block.y}
            width={BLOCK_SIZE}
            height={BLOCK_SIZE}
            fill={pixelColor}
          />
        ))}
      </svg>
    </div>
  );
}
