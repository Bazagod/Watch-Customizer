/**
 * @copyright © 2026 Bazagod. Tous droits réservés.
 * @author Bazagod
 * @project Chrono Studio
 */

"use client";

import { motion } from "framer-motion";
import { useWatchStore } from "@/store/watch-store";

const MATERIAL_PRICES: Record<string, number> = {
  leather: 550_000,
  steel: 1_300_000,
  rubber: 350_000,
  nato: 230_000,
};

const CASE_PRICES: Record<string, number> = {
  silver: 6_900_000,
  gold: 25_600_000,
  rosegold: 21_500_000,
  black: 9_200_000,
};

const SIZE_MULTIPLIER: Record<number, number> = {
  38: 0.95,
  40: 1.0,
  42: 1.05,
  44: 1.1,
};

export default function PriceSummary() {
  const { config } = useWatchStore();

  const strapPrice = MATERIAL_PRICES[config.strap.material] ?? 190;
  const casePrice = CASE_PRICES[config.case.finish] ?? 2400;
  const sizeMultiplier = SIZE_MULTIPLIER[config.size] ?? 1;
  const total = Math.round((casePrice + strapPrice) * sizeMultiplier);

  return (
    <motion.div
      key={total}
      initial={{ opacity: 0.5, y: 5 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col items-center gap-1"
    >
      <p className="text-zinc-500 text-[10px] tracking-[0.3em] uppercase">À partir de</p>
      <p className="text-white text-2xl font-light tracking-wider">
        {total.toLocaleString("fr-FR")}&nbsp;Fbu
      </p>
    </motion.div>
  );
}
