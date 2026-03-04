/**
 * @copyright © 2026 Bazagod. Tous droits réservés.
 * @author Bazagod
 * @project Chrono Studio
 */

"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useWatchStore } from "@/store/watch-store";
import {
  STRAP_OPTIONS,
  DIAL_OPTIONS,
  CASE_OPTIONS,
  SIZE_OPTIONS,
  StrapOption,
  DialOption,
  CaseOption,
  CaseSize,
} from "@/config/watch-config";
import { useState } from "react";

type Tab = "strap" | "dial" | "case" | "size";

const TABS: { id: Tab; label: string }[] = [
  { id: "strap", label: "Bracelet" },
  { id: "dial", label: "Cadran" },
  { id: "case", label: "Boîtier" },
  { id: "size", label: "Taille" },
];

function ColorSwatch({
  hex,
  accent,
  selected,
  onClick,
  label,
}: {
  hex: string;
  accent?: string;
  selected: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <motion.button
      onClick={onClick}
      className="group relative flex flex-col items-center gap-2"
      whileTap={{ scale: 0.95 }}
    >
      <div
        className={`relative w-12 h-12 rounded-full transition-all duration-300 ${
          selected ? "ring-2 ring-white ring-offset-2 ring-offset-[#0a0a0a] scale-110" : "hover:scale-105"
        }`}
      >
        <div className="absolute inset-0 rounded-full overflow-hidden" style={{ backgroundColor: hex }}>
          {accent && (
            <div className="absolute inset-0 rounded-full" style={{
              background: `linear-gradient(135deg, ${accent}40 0%, transparent 50%)`,
            }} />
          )}
        </div>
        {selected && (
          <motion.div
            layoutId="swatch-indicator"
            className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-white rounded-full"
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
          />
        )}
      </div>
      <span className={`text-[10px] tracking-wider uppercase transition-colors duration-200 ${
        selected ? "text-white" : "text-zinc-500 group-hover:text-zinc-300"
      }`}>
        {label}
      </span>
    </motion.button>
  );
}

function SizeButton({ size, selected, onClick }: { size: CaseSize; selected: boolean; onClick: () => void }) {
  return (
    <motion.button
      onClick={onClick}
      whileTap={{ scale: 0.95 }}
      className={`relative px-6 py-3 rounded-xl border transition-all duration-300 ${
        selected
          ? "border-white/30 bg-white/10 text-white"
          : "border-white/5 bg-white/[0.02] text-zinc-500 hover:border-white/10 hover:text-zinc-300"
      }`}
    >
      {selected && (
        <motion.div
          layoutId="size-bg"
          className="absolute inset-0 rounded-xl bg-white/10 border border-white/20"
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
        />
      )}
      <span className="relative text-sm font-medium tracking-wide">{size}mm</span>
    </motion.button>
  );
}

export default function ConfigPanel() {
  const { config, setStrap, setDial, setCase, setSize } = useWatchStore();
  const [activeTab, setActiveTab] = useState<Tab>("strap");

  const renderContent = () => {
    switch (activeTab) {
      case "strap":
        return (
          <motion.div
            key="strap"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <p className="text-zinc-400 text-xs tracking-widest uppercase mb-5">Matière & Couleur</p>

            {(["leather", "steel", "rubber", "nato"] as const).map((material) => {
              const options = STRAP_OPTIONS.filter((s) => s.material === material);
              if (options.length === 0) return null;
              const materialLabel = { leather: "Cuir", steel: "Acier", rubber: "Caoutchouc", nato: "NATO" }[material];
              return (
                <div key={material} className="mb-6">
                  <p className="text-zinc-500 text-[10px] tracking-[0.2em] uppercase mb-3">{materialLabel}</p>
                  <div className="flex gap-4 flex-wrap">
                    {options.map((strap: StrapOption) => (
                      <ColorSwatch
                        key={strap.id}
                        hex={strap.hex}
                        accent={strap.accent}
                        selected={config.strap.id === strap.id}
                        onClick={() => setStrap(strap)}
                        label={strap.labelFr}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </motion.div>
        );

      case "dial":
        return (
          <motion.div
            key="dial"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <p className="text-zinc-400 text-xs tracking-widest uppercase mb-5">Couleur du Cadran</p>
            <div className="flex gap-4 flex-wrap">
              {DIAL_OPTIONS.map((dial: DialOption) => (
                <ColorSwatch
                  key={dial.id}
                  hex={dial.hex}
                  selected={config.dial.id === dial.id}
                  onClick={() => setDial(dial)}
                  label={dial.labelFr}
                />
              ))}
            </div>
          </motion.div>
        );

      case "case":
        return (
          <motion.div
            key="case"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <p className="text-zinc-400 text-xs tracking-widest uppercase mb-5">Finition du Boîtier</p>
            <div className="flex gap-4 flex-wrap">
              {CASE_OPTIONS.map((caseOpt: CaseOption) => (
                <ColorSwatch
                  key={caseOpt.id}
                  hex={caseOpt.hex}
                  accent={caseOpt.highlight}
                  selected={config.case.id === caseOpt.id}
                  onClick={() => setCase(caseOpt)}
                  label={caseOpt.labelFr}
                />
              ))}
            </div>
          </motion.div>
        );

      case "size":
        return (
          <motion.div
            key="size"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <p className="text-zinc-400 text-xs tracking-widest uppercase mb-5">Taille du Boîtier</p>
            <div className="flex gap-3 flex-wrap">
              {SIZE_OPTIONS.map((s) => (
                <SizeButton key={s} size={s} selected={config.size === s} onClick={() => setSize(s)} />
              ))}
            </div>
          </motion.div>
        );
    }
  };

  return (
    <div className="w-full max-w-lg">
      {/* Tab bar */}
      <div className="flex gap-1 p-1 bg-white/[0.03] rounded-2xl border border-white/5 mb-8">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`relative flex-1 py-2.5 text-xs font-medium tracking-wider uppercase rounded-xl transition-colors duration-200 ${
              activeTab === tab.id ? "text-white" : "text-zinc-500 hover:text-zinc-300"
            }`}
          >
            {activeTab === tab.id && (
              <motion.div
                layoutId="tab-bg"
                className="absolute inset-0 bg-white/[0.08] rounded-xl border border-white/10"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="min-h-[200px]">
        <AnimatePresence mode="wait">{renderContent()}</AnimatePresence>
      </div>
    </div>
  );
}
