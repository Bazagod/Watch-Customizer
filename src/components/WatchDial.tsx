/**
 * @copyright © 2026 Bazagod. Tous droits réservés.
 * @author Bazagod
 * @project Chrono Studio
 */

"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { DialOption, CaseSize } from "@/config/watch-config";

interface WatchDialProps {
  dial: DialOption;
  size: CaseSize;
}

const HOUR_LABELS = ["12", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11"];

export default function WatchDial({ dial, size }: WatchDialProps) {
  const scale = size / 42;
  const r = 29 * scale;
  const cx = 100;
  const cy = 105;

  const [time, setTime] = useState(() => {
    const now = new Date();
    return {
      hours: now.getHours() % 12,
      minutes: now.getMinutes(),
      seconds: now.getSeconds(),
      date: now.getDate(),
    };
  });

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime({
        hours: now.getHours() % 12,
        minutes: now.getMinutes(),
        seconds: now.getSeconds(),
        date: now.getDate(),
      });
    };
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  const hourAngle = (time.hours + time.minutes / 60) * 30 - 90;
  const minuteAngle = time.minutes * 6 - 90;
  const secondAngle = time.seconds * 6 - 90;

  return (
    <motion.g
      key={dial.id}
      initial={{ opacity: 0, rotate: -3 }}
      animate={{ opacity: 1, rotate: 0 }}
      exit={{ opacity: 0, rotate: 3 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformOrigin: `${cx}px ${cy}px` }}
    >
      {/* Dial face */}
      <circle cx={cx} cy={cy} r={r} fill={dial.hex} />
      <circle cx={cx} cy={cy} r={r} fill="url(#dialGrad)" opacity="0.4" />

      {/* Sunburst texture */}
      {Array.from({ length: 72 }).map((_, i) => {
        const angle = (i * 5) * (Math.PI / 180);
        return (
          <line
            key={i}
            x1={cx}
            y1={cy}
            x2={cx + r * Math.cos(angle)}
            y2={cy + r * Math.sin(angle)}
            stroke={dial.markerColor}
            strokeWidth="0.15"
            opacity="0.08"
          />
        );
      })}

      {/* Hour markers */}
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i * 30 - 90) * (Math.PI / 180);
        const markerR1 = r - 2;
        const markerR2 = i % 3 === 0 ? r - 7 : r - 5;
        return (
          <line
            key={i}
            x1={cx + markerR1 * Math.cos(angle)}
            y1={cy + markerR1 * Math.sin(angle)}
            x2={cx + markerR2 * Math.cos(angle)}
            y2={cy + markerR2 * Math.sin(angle)}
            stroke={dial.markerColor}
            strokeWidth={i % 3 === 0 ? 1.8 : 0.8}
            strokeLinecap="round"
          />
        );
      })}

      {/* Hour numerals */}
      {HOUR_LABELS.map((label, i) => {
        const angle = (i * 30 - 90) * (Math.PI / 180);
        const labelR = r - 11;
        return (
          <text
            key={i}
            x={cx + labelR * Math.cos(angle)}
            y={cy + labelR * Math.sin(angle)}
            fill={dial.textColor}
            fontSize={3.5 * scale}
            fontFamily="'Georgia', serif"
            fontWeight="500"
            textAnchor="middle"
            dominantBaseline="central"
            opacity="0.85"
          >
            {label}
          </text>
        );
      })}

      {/* Brand text */}
      <text x={cx} y={cy - 10 * scale} fill={dial.textColor} fontSize={2.8 * scale} fontFamily="'Georgia', serif" textAnchor="middle" letterSpacing="1.5" opacity="0.7">
        CHRONO
      </text>
      <text x={cx} y={cy - 7 * scale} fill={dial.textColor} fontSize={1.5 * scale} fontFamily="sans-serif" textAnchor="middle" letterSpacing="2" opacity="0.4">
        SWISS MADE
      </text>

      {/* Sub-dial (decorative) */}
      <circle cx={cx} cy={cy + 10 * scale} r={6 * scale} fill="none" stroke={dial.markerColor} strokeWidth="0.3" opacity="0.3" />
      <text x={cx} y={cy + 10 * scale + 0.5} fill={dial.textColor} fontSize={1.8 * scale} fontFamily="sans-serif" textAnchor="middle" dominantBaseline="central" opacity="0.3">
        60
      </text>

      {/* Hour hand */}
      <motion.line
        x1={cx}
        y1={cy}
        x2={cx + 14 * scale * Math.cos(hourAngle * Math.PI / 180)}
        y2={cy + 14 * scale * Math.sin(hourAngle * Math.PI / 180)}
        stroke={dial.textColor}
        strokeWidth={2.2}
        strokeLinecap="round"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      />

      {/* Minute hand */}
      <motion.line
        x1={cx}
        y1={cy}
        x2={cx + 20 * scale * Math.cos(minuteAngle * Math.PI / 180)}
        y2={cy + 20 * scale * Math.sin(minuteAngle * Math.PI / 180)}
        stroke={dial.textColor}
        strokeWidth={1.4}
        strokeLinecap="round"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      />

      {/* Second hand */}
      <motion.line
        x1={cx - 5 * scale * Math.cos(secondAngle * Math.PI / 180)}
        y1={cy - 5 * scale * Math.sin(secondAngle * Math.PI / 180)}
        x2={cx + 22 * scale * Math.cos(secondAngle * Math.PI / 180)}
        y2={cy + 22 * scale * Math.sin(secondAngle * Math.PI / 180)}
        stroke="#E8352D"
        strokeWidth={0.5}
        strokeLinecap="round"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      />

      {/* Center pin */}
      <circle cx={cx} cy={cy} r={1.5} fill={dial.textColor} />
      <circle cx={cx} cy={cy} r={0.8} fill={dial.hex} />

      {/* Date window */}
      <rect x={cx + 13 * scale} y={cy - 2.5} width={7 * scale} height={5} rx="0.8" fill="#fff" opacity="0.9" />
      <text x={cx + 16.5 * scale} y={cy + 0.5} fill="#222" fontSize={3 * scale} fontFamily="sans-serif" fontWeight="600" textAnchor="middle" dominantBaseline="central">
        {time.date}
      </text>

      <defs>
        <radialGradient id="dialGrad" cx="40%" cy="35%">
          <stop offset="0%" stopColor="white" stopOpacity="0.15" />
          <stop offset="100%" stopColor="black" stopOpacity="0.1" />
        </radialGradient>
      </defs>
    </motion.g>
  );
}
