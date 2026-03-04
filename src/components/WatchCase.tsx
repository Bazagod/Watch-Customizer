/**
 * @copyright © 2026 Bazagod. Tous droits réservés.
 * @author Bazagod
 * @project Chrono Studio
 */

"use client";

import { motion } from "framer-motion";
import { CaseOption, CaseSize } from "@/config/watch-config";

interface WatchCaseProps {
  caseOption: CaseOption;
  size: CaseSize;
}

export default function WatchCase({ caseOption, size }: WatchCaseProps) {
  const scale = size / 42;
  const r = 32 * scale;
  const cx = 100;
  const cy = 105;

  return (
    <motion.g
      key={caseOption.id}
      initial={{ scale: 0.95, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 1.02, opacity: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Case shadow */}
      <ellipse cx={cx} cy={cy + 2} rx={r + 2} ry={r + 2} fill="rgba(0,0,0,0.2)" filter="url(#caseShadow)" />

      {/* Outer case (bezel) */}
      <circle cx={cx} cy={cy} r={r + 3} fill={caseOption.hex} />
      <circle cx={cx} cy={cy} r={r + 3} fill="url(#bezelGrad)" opacity="0.5" />

      {/* Bezel markings */}
      {Array.from({ length: 60 }).map((_, i) => {
        const angle = (i * 6 - 90) * (Math.PI / 180);
        const isHour = i % 5 === 0;
        const r1 = r + 1.5;
        const r2 = isHour ? r - 1 : r + 0.5;
        return (
          <line
            key={i}
            x1={cx + r1 * Math.cos(angle)}
            y1={cy + r1 * Math.sin(angle)}
            x2={cx + r2 * Math.cos(angle)}
            y2={cy + r2 * Math.sin(angle)}
            stroke={caseOption.highlight}
            strokeWidth={isHour ? 0.8 : 0.3}
            opacity={isHour ? 0.7 : 0.3}
          />
        );
      })}

      {/* Inner case ring */}
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={caseOption.shadow} strokeWidth="0.8" />

      {/* Crown (right side) */}
      <rect x={cx + r + 2} y={cy - 4} width={5} height={8} rx="1.5" fill={caseOption.hex} />
      <rect x={cx + r + 2} y={cy - 4} width={5} height={8} rx="1.5" fill="url(#crownGrad)" opacity="0.5" />
      {/* Crown grooves */}
      {[-2, 0, 2].map((offset) => (
        <line
          key={offset}
          x1={cx + r + 5}
          y1={cy + offset}
          x2={cx + r + 7}
          y2={cy + offset}
          stroke={caseOption.shadow}
          strokeWidth="0.4"
          opacity="0.5"
        />
      ))}

      {/* Lugs */}
      {[
        { x: cx - 14 * scale, y: cy - r - 1, w: 6, h: 6 },
        { x: cx + 8 * scale, y: cy - r - 1, w: 6, h: 6 },
        { x: cx - 14 * scale, y: cy + r - 5, w: 6, h: 6 },
        { x: cx + 8 * scale, y: cy + r - 5, w: 6, h: 6 },
      ].map((lug, i) => (
        <rect key={i} x={lug.x} y={lug.y} width={lug.w} height={lug.h} rx="1" fill={caseOption.hex} opacity="0.8" />
      ))}

      {/* Defs */}
      <defs>
        <filter id="caseShadow">
          <feGaussianBlur stdDeviation="3" />
        </filter>
        <linearGradient id="bezelGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="white" stopOpacity="0.4" />
          <stop offset="50%" stopColor="white" stopOpacity="0" />
          <stop offset="100%" stopColor="black" stopOpacity="0.2" />
        </linearGradient>
        <linearGradient id="crownGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="white" stopOpacity="0.3" />
          <stop offset="100%" stopColor="black" stopOpacity="0.2" />
        </linearGradient>
      </defs>
    </motion.g>
  );
}
