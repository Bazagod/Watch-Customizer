/**
 * @copyright © 2026 Bazagod. Tous droits réservés.
 * @author Bazagod
 * @project Chrono Studio
 */

"use client";

import { motion } from "framer-motion";
import { StrapOption } from "@/config/watch-config";

interface WatchStrapProps {
  strap: StrapOption;
  scale: number;
}

function LeatherTexture({ id }: { id: string }) {
  return (
    <defs>
      <filter id={`leather-${id}`}>
        <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" seed={2} />
        <feColorMatrix type="saturate" values="0" />
        <feBlend in="SourceGraphic" mode="soft-light" />
      </filter>
      <filter id={`stitch-shadow-${id}`}>
        <feDropShadow dx="0" dy="0.5" stdDeviation="0.3" floodOpacity="0.3" />
      </filter>
    </defs>
  );
}

function StrapStitching({ x, yStart, yEnd, color }: { x: number; yStart: number; yEnd: number; color: string }) {
  const stitches = [];
  const gap = 8;
  const stitchLen = 4;
  for (let y = yStart; y < yEnd; y += gap) {
    stitches.push(
      <line key={y} x1={x} y1={y} x2={x} y2={y + stitchLen} stroke={color} strokeWidth="0.8" strokeLinecap="round" opacity="0.5" />
    );
  }
  return <>{stitches}</>;
}

function SteelLinks({ yStart, yEnd, width, hex, accent }: { yStart: number; yEnd: number; width: number; hex: string; accent: string }) {
  const links = [];
  const linkHeight = 6;
  const gap = 1;
  const xCenter = 100;

  for (let y = yStart; y < yEnd; y += linkHeight + gap) {
    const linkW = width * 0.85;
    links.push(
      <g key={y}>
        <rect x={xCenter - linkW / 2} y={y} width={linkW / 3 - 0.5} height={linkHeight} rx="1" fill={hex} />
        <rect x={xCenter - linkW / 6 + 0.25} y={y} width={linkW / 3 - 0.5} height={linkHeight} rx="1" fill={accent} />
        <rect x={xCenter + linkW / 6 + 0.5} y={y} width={linkW / 3 - 0.5} height={linkHeight} rx="1" fill={hex} />
        <line x1={xCenter - linkW / 2} y1={y + linkHeight} x2={xCenter + linkW / 2} y2={y + linkHeight} stroke="rgba(0,0,0,0.15)" strokeWidth="0.5" />
      </g>
    );
  }
  return <>{links}</>;
}

export default function WatchStrap({ strap, scale }: WatchStrapProps) {
  const width = 36 * (scale / 42);
  const xCenter = 100;
  const isSteel = strap.material === "steel";
  const isLeather = strap.material === "leather";
  const isNato = strap.material === "nato";

  return (
    <motion.g
      key={strap.id}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      {isLeather && <LeatherTexture id={strap.id} />}

      {/* Top strap */}
      {isSteel ? (
        <SteelLinks yStart={18} yEnd={62} width={width} hex={strap.hex} accent={strap.accent} />
      ) : (
        <g>
          <rect
            x={xCenter - width / 2}
            y={18}
            width={width}
            height={52}
            rx={isNato ? 1 : 3}
            fill={strap.hex}
            filter={isLeather ? `url(#leather-${strap.id})` : undefined}
          />
          <rect x={xCenter - width / 2} y={18} width={width} height={52} rx={isNato ? 1 : 3} fill="url(#strapTopGrad)" opacity="0.3" />
          {isLeather && (
            <>
              <StrapStitching x={xCenter - width / 2 + 3} yStart={22} yEnd={68} color={strap.accent} />
              <StrapStitching x={xCenter + width / 2 - 3} yStart={22} yEnd={68} color={strap.accent} />
            </>
          )}
          {isNato && (
            <>
              <rect x={xCenter - width / 2 + 2} y={18} width={width - 4} height={52} rx="0.5" fill={strap.accent} opacity="0.15" />
            </>
          )}
        </g>
      )}

      {/* Bottom strap */}
      {isSteel ? (
        <SteelLinks yStart={142} yEnd={190} width={width} hex={strap.hex} accent={strap.accent} />
      ) : (
        <g>
          <rect
            x={xCenter - width / 2}
            y={138}
            width={width}
            height={58}
            rx={isNato ? 1 : 3}
            fill={strap.hex}
            filter={isLeather ? `url(#leather-${strap.id})` : undefined}
          />
          <rect x={xCenter - width / 2} y={138} width={width} height={58} rx={isNato ? 1 : 3} fill="url(#strapBottomGrad)" opacity="0.3" />
          {isLeather && (
            <>
              <StrapStitching x={xCenter - width / 2 + 3} yStart={142} yEnd={194} color={strap.accent} />
              <StrapStitching x={xCenter + width / 2 - 3} yStart={142} yEnd={194} color={strap.accent} />
            </>
          )}
          {isNato && (
            <rect x={xCenter - width / 2 + 2} y={138} width={width - 4} height={58} rx="0.5" fill={strap.accent} opacity="0.15" />
          )}
          {/* Buckle / clasp */}
          {!isSteel && (
            <g>
              <rect x={xCenter - 6} y={182} width={12} height={4} rx="1" fill="#888" opacity="0.8" />
              <rect x={xCenter - 8} y={186} width={16} height={2} rx="0.5" fill="#999" opacity="0.7" />
            </g>
          )}
          {/* Strap holes for leather */}
          {isLeather && (
            <g>
              {[160, 167, 174].map((y) => (
                <ellipse key={y} cx={xCenter} cy={y} rx="1.5" ry="1.8" fill="rgba(0,0,0,0.4)" />
              ))}
            </g>
          )}
        </g>
      )}

      {/* Gradient defs for depth */}
      <defs>
        <linearGradient id="strapTopGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="white" stopOpacity="0.2" />
          <stop offset="100%" stopColor="black" stopOpacity="0.15" />
        </linearGradient>
        <linearGradient id="strapBottomGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="black" stopOpacity="0.1" />
          <stop offset="100%" stopColor="black" stopOpacity="0.2" />
        </linearGradient>
      </defs>
    </motion.g>
  );
}
