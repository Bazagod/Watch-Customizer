/**
 * @copyright © 2026 Bazagod. Tous droits réservés.
 * @author Bazagod
 * @project Chrono Studio
 */

export type StrapMaterial = "leather" | "steel" | "rubber" | "nato";
export type StrapColor = "black" | "brown" | "tan" | "silver" | "gold" | "rosegold" | "navy" | "olive";
export type DialColor = "black" | "blue" | "white" | "green" | "champagne";
export type CaseFinish = "silver" | "gold" | "rosegold" | "black";
export type CaseSize = 38 | 40 | 42 | 44;

export interface WatchVariant {
  id: string;
  label: string;
  labelFr: string;
}

export interface StrapOption extends WatchVariant {
  material: StrapMaterial;
  color: StrapColor;
  hex: string;
  accent: string;
  texture?: string;
}

export interface DialOption extends WatchVariant {
  color: DialColor;
  hex: string;
  textColor: string;
  markerColor: string;
}

export interface CaseOption extends WatchVariant {
  finish: CaseFinish;
  hex: string;
  highlight: string;
  shadow: string;
}

export interface WatchConfig {
  strap: StrapOption;
  dial: DialOption;
  case: CaseOption;
  size: CaseSize;
}

export const STRAP_OPTIONS: StrapOption[] = [
  { id: "leather-black", label: "Black Leather", labelFr: "Cuir Noir", material: "leather", color: "black", hex: "#1a1a1a", accent: "#2d2d2d", texture: "leather" },
  { id: "leather-brown", label: "Saddle Brown", labelFr: "Cuir Marron", material: "leather", color: "brown", hex: "#6B3A2A", accent: "#8B5E3C", texture: "leather" },
  { id: "leather-tan", label: "Tan Leather", labelFr: "Cuir Fauve", material: "leather", color: "tan", hex: "#C19A6B", accent: "#D4AF7A", texture: "leather" },
  { id: "steel-silver", label: "Steel Bracelet", labelFr: "Acier Argent", material: "steel", color: "silver", hex: "#C0C0C0", accent: "#E8E8E8" },
  { id: "steel-gold", label: "Gold Bracelet", labelFr: "Acier Or", material: "steel", color: "gold", hex: "#D4A843", accent: "#F0D080" },
  { id: "steel-rosegold", label: "Rose Gold Bracelet", labelFr: "Acier Or Rose", material: "steel", color: "rosegold", hex: "#B76E79", accent: "#D4949E" },
  { id: "rubber-black", label: "Black Rubber", labelFr: "Caoutchouc Noir", material: "rubber", color: "black", hex: "#222222", accent: "#333333" },
  { id: "nato-navy", label: "Navy NATO", labelFr: "NATO Marine", material: "nato", color: "navy", hex: "#1B2A4A", accent: "#2C3E6B" },
  { id: "nato-olive", label: "Olive NATO", labelFr: "NATO Olive", material: "nato", color: "olive", hex: "#4A5028", accent: "#6B7340" },
];

export const DIAL_OPTIONS: DialOption[] = [
  { id: "dial-black", label: "Noir", labelFr: "Noir", color: "black", hex: "#0D0D0D", textColor: "#FFFFFF", markerColor: "#C0C0C0" },
  { id: "dial-blue", label: "Midnight Blue", labelFr: "Bleu Nuit", color: "blue", hex: "#0A1628", textColor: "#FFFFFF", markerColor: "#87CEEB" },
  { id: "dial-white", label: "Blanc", labelFr: "Blanc", color: "white", hex: "#F5F5F0", textColor: "#1a1a1a", markerColor: "#333333" },
  { id: "dial-green", label: "British Green", labelFr: "Vert Anglais", color: "green", hex: "#0B3B2D", textColor: "#FFFFFF", markerColor: "#90C5A9" },
  { id: "dial-champagne", label: "Champagne", labelFr: "Champagne", color: "champagne", hex: "#F7E7CE", textColor: "#4A3728", markerColor: "#8B7355" },
];

export const CASE_OPTIONS: CaseOption[] = [
  { id: "case-silver", label: "Stainless Steel", labelFr: "Acier Inoxydable", finish: "silver", hex: "#D0D0D0", highlight: "#F0F0F0", shadow: "#909090" },
  { id: "case-gold", label: "Yellow Gold", labelFr: "Or Jaune", finish: "gold", hex: "#D4A843", highlight: "#F0D080", shadow: "#A07828" },
  { id: "case-rosegold", label: "Rose Gold", labelFr: "Or Rose", finish: "rosegold", hex: "#B76E79", highlight: "#D4949E", shadow: "#8B4F58" },
  { id: "case-black", label: "Black PVD", labelFr: "PVD Noir", finish: "black", hex: "#2A2A2A", highlight: "#4A4A4A", shadow: "#111111" },
];

export const SIZE_OPTIONS: CaseSize[] = [38, 40, 42, 44];

export const DEFAULT_CONFIG: WatchConfig = {
  strap: STRAP_OPTIONS[0],
  dial: DIAL_OPTIONS[0],
  case: CASE_OPTIONS[0],
  size: 42,
};
