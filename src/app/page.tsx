/**
 * @copyright © 2026 Bazagod. Tous droits réservés.
 * @author Bazagod
 * @project Chrono Studio
 */

import { Suspense } from "react";
import WatchCustomizer from "@/components/WatchCustomizer";

function LoadingFallback() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-10 h-10 border-2 border-zinc-700 border-t-zinc-300 rounded-full animate-spin" />
        <p className="text-zinc-500 text-xs tracking-[0.3em] uppercase">Chargement</p>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <WatchCustomizer />
    </Suspense>
  );
}
