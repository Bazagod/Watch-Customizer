/**
 * @copyright © 2026 Bazagod. Tous droits réservés.
 * @author Bazagod
 * @project Chrono Studio
 */

"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useWatchStore } from "@/store/watch-store";
import WatchPreview from "./WatchPreview";
import ConfigPanel from "./ConfigPanel";
import ShareButton from "./ShareButton";
import PriceSummary from "./PriceSummary";

export default function WatchCustomizer() {
  const searchParams = useSearchParams();
  const { loadFromParams, config } = useWatchStore();

  useEffect(() => {
    if (searchParams.toString()) {
      loadFromParams(searchParams);
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const params = useWatchStore.getState().toSearchParams();
    const url = `${window.location.pathname}?${params}`;
    window.history.replaceState(null, "", url);
  }, [config]);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white overflow-hidden">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-[#0a0a0a]/80 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-zinc-300 to-zinc-600 flex items-center justify-center">
              <span className="text-[10px] font-bold text-black tracking-tighter">CH</span>
            </div>
            <span className="text-sm font-medium tracking-[0.2em] uppercase text-zinc-300">Chrono Studio</span>
          </div>
          <ShareButton />
        </div>
      </header>

      {/* Main content */}
      <main className="pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-6">
          {/* Title section */}
          <div className="text-center pt-8 pb-4">
            <h1 className="text-3xl md:text-4xl font-extralight tracking-[0.15em] uppercase text-zinc-200 mb-2">
              Configurateur
            </h1>
            <p className="text-zinc-500 text-sm tracking-widest uppercase">
              Créez votre montre unique
            </p>
          </div>

          {/* Two-column layout */}
          <div className="flex flex-col lg:flex-row items-center lg:items-start justify-center gap-8 lg:gap-16 mt-4">
            {/* Watch preview - left */}
            <div className="flex flex-col items-center gap-6 lg:sticky lg:top-28">
              <WatchPreview />
              <PriceSummary />

              {/* Current config summary */}
              <div className="flex gap-3 flex-wrap justify-center">
                {[
                  { label: config.strap.labelFr, color: config.strap.hex },
                  { label: config.dial.labelFr, color: config.dial.hex },
                  { label: config.case.labelFr, color: config.case.hex },
                  { label: `${config.size}mm`, color: "transparent" },
                ].map((item) => (
                  <span
                    key={item.label}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/[0.03] border border-white/5 rounded-full text-[10px] tracking-wider uppercase text-zinc-400"
                  >
                    {item.color !== "transparent" && (
                      <span className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                    )}
                    {item.label}
                  </span>
                ))}
              </div>
            </div>

            {/* Config panel - right */}
            <div className="w-full lg:w-auto lg:min-w-[400px] lg:max-w-[480px]">
              <ConfigPanel />
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 py-10">
        <div className="max-w-7xl mx-auto px-6 text-center space-y-4">
          <p className="text-zinc-600 text-[10px] tracking-[0.3em] uppercase">
            Chrono Studio — Configurateur de Montres de Luxe
          </p>
          <div className="flex items-center justify-center gap-2">
            <div className="h-px w-8 bg-gradient-to-r from-transparent to-zinc-700" />
            <p className="text-zinc-500 text-[11px] tracking-[0.25em] uppercase font-medium">
              Conçu &amp; Développé par <span className="text-zinc-300 font-semibold">Bazagod</span>
            </p>
            <div className="h-px w-8 bg-gradient-to-l from-transparent to-zinc-700" />
          </div>
          <p className="text-zinc-700 text-[9px] tracking-[0.2em] uppercase">
            &copy; {new Date().getFullYear()} Bazagod. Tous droits réservés.
          </p>
        </div>
      </footer>
    </div>
  );
}
