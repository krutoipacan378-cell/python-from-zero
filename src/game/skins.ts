export interface Skin {
  id: string;
  name: string;
  price: number;
  /** Body, saddles, thin ring around a saddle, belly. */
  base: string;
  saddle: string;
  ring: string;
  belly: string;
}

export const SKINS: Skin[] = [
  { id: "royal", name: "Королевский", price: 0, base: "#ffcb05", saddle: "#1a1205", ring: "#a85a00", belly: "#ffe59a" },
  { id: "tree", name: "Древесный", price: 60, base: "#4fbf4a", saddle: "#e8f7d0", ring: "#1f6b2a", belly: "#e9f48a" },
  { id: "coral", name: "Коралловый", price: 90, base: "#ff5a45", saddle: "#14100e", ring: "#fff3dc", belly: "#ffb199" },
  { id: "blue", name: "Синий", price: 120, base: "#3f8fff", saddle: "#0b1c46", ring: "#9fd0ff", belly: "#cfe6ff" },
  { id: "albino", name: "Альбинос", price: 160, base: "#fff4dc", saddle: "#ffb62e", ring: "#ff8a3d", belly: "#ffffff" },
  { id: "terminal", name: "Терминал", price: 220, base: "#17231b", saddle: "#35e07f", ring: "#0c120e", belly: "#1f3a2a" },
];
export const skinById = (id: string) => SKINS.find((s) => s.id === id) ?? SKINS[0];
