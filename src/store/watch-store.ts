/**
 * @copyright © 2026 Bazagod. Tous droits réservés.
 * @author Bazagod
 * @project Chrono Studio
 */

import { create } from "zustand";
import {
  WatchConfig,
  StrapOption,
  DialOption,
  CaseOption,
  CaseSize,
  DEFAULT_CONFIG,
  STRAP_OPTIONS,
  DIAL_OPTIONS,
  CASE_OPTIONS,
  SIZE_OPTIONS,
} from "@/config/watch-config";

interface WatchStore {
  config: WatchConfig;
  setStrap: (strap: StrapOption) => void;
  setDial: (dial: DialOption) => void;
  setCase: (caseOption: CaseOption) => void;
  setSize: (size: CaseSize) => void;
  loadFromParams: (params: URLSearchParams) => void;
  toSearchParams: () => string;
}

export const useWatchStore = create<WatchStore>((set, get) => ({
  config: DEFAULT_CONFIG,

  setStrap: (strap) => set((state) => ({ config: { ...state.config, strap } })),
  setDial: (dial) => set((state) => ({ config: { ...state.config, dial } })),
  setCase: (caseOption) => set((state) => ({ config: { ...state.config, case: caseOption } })),
  setSize: (size) => set((state) => ({ config: { ...state.config, size } })),

  loadFromParams: (params) => {
    const strapId = params.get("strap");
    const dialId = params.get("dial");
    const caseId = params.get("case");
    const sizeParam = params.get("size");

    const strap = STRAP_OPTIONS.find((s) => s.id === strapId) ?? DEFAULT_CONFIG.strap;
    const dial = DIAL_OPTIONS.find((d) => d.id === dialId) ?? DEFAULT_CONFIG.dial;
    const caseOption = CASE_OPTIONS.find((c) => c.id === caseId) ?? DEFAULT_CONFIG.case;
    const size = sizeParam && SIZE_OPTIONS.includes(Number(sizeParam) as CaseSize)
      ? (Number(sizeParam) as CaseSize)
      : DEFAULT_CONFIG.size;

    set({ config: { strap, dial, case: caseOption, size } });
  },

  toSearchParams: () => {
    const { config } = get();
    const params = new URLSearchParams();
    params.set("strap", config.strap.id);
    params.set("dial", config.dial.id);
    params.set("case", config.case.id);
    params.set("size", String(config.size));
    return params.toString();
  },
}));
