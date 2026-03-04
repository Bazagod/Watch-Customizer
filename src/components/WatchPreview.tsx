/**
 * @copyright © 2026 Bazagod. Tous droits réservés.
 * @author Bazagod
 * @project Chrono Studio
 */

"use client";

import { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import { useWatchStore } from "@/store/watch-store";
import WatchStrap from "./WatchStrap";
import WatchCase from "./WatchCase";
import WatchDial from "./WatchDial";

function WatchSkeleton() {
  return (
    <svg
      viewBox="0 0 200 210"
      className="w-[340px] h-[360px] md:w-[420px] md:h-[440px]"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x={82} y={18} width={36} height={52} rx={3} fill="#1a1a1a" opacity="0.3" />
      <rect x={82} y={138} width={36} height={58} rx={3} fill="#1a1a1a" opacity="0.3" />
      <circle cx={100} cy={105} r={35} fill="#1a1a1a" opacity="0.4" />
      <circle cx={100} cy={105} r={29} fill="#0d0d0d" opacity="0.5" />
    </svg>
  );
}

export default function WatchPreview() {
  const { config } = useWatchStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="relative flex items-center justify-center">
      {/* Ambient glow */}
      <div
        className="absolute w-[300px] h-[300px] rounded-full blur-[80px] opacity-20 transition-colors duration-1000"
        style={{ backgroundColor: config.case.highlight }}
      />

      {!mounted ? (
        <WatchSkeleton />
      ) : (
        <svg
          viewBox="0 0 200 210"
          className="w-[340px] h-[360px] md:w-[420px] md:h-[440px] drop-shadow-2xl"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Strap layer (behind) */}
          <AnimatePresence mode="wait">
            <WatchStrap key={`strap-${config.strap.id}`} strap={config.strap} scale={config.size} />
          </AnimatePresence>

          {/* Case layer */}
          <AnimatePresence mode="wait">
            <WatchCase key={`case-${config.case.id}`} caseOption={config.case} size={config.size} />
          </AnimatePresence>

          {/* Dial layer (front) */}
          <AnimatePresence mode="wait">
            <WatchDial key={`dial-${config.dial.id}`} dial={config.dial} size={config.size} />
          </AnimatePresence>

          {/* Glass reflection */}
          <defs>
            <linearGradient id="glassReflection" x1="0.3" y1="0" x2="0.7" y2="1">
              <stop offset="0%" stopColor="white" stopOpacity="0.12" />
              <stop offset="40%" stopColor="white" stopOpacity="0.03" />
              <stop offset="60%" stopColor="white" stopOpacity="0" />
              <stop offset="100%" stopColor="white" stopOpacity="0.05" />
            </linearGradient>
          </defs>
          <circle
            cx={100}
            cy={105}
            r={29 * (config.size / 42)}
            fill="url(#glassReflection)"
            style={{ pointerEvents: "none" }}
          />
        </svg>
      )}
    </div>
  );
}
