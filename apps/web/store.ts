import { create } from "zustand";

interface AmpSettings {
  gain: number;
  level: number;
}

interface FxSettings {
  reverb: number;
  chorus: number;
}

interface Patch {
  name: string;
  amp: AmpSettings;
  fx: FxSettings;
}

interface PatchStore {
  patch: Patch;
  setPatch: (patch: Patch) => void;
}

export const usePatchStore = create<PatchStore>((set) => ({
  patch: {
    name: "Unnamed Patch",
    amp: { gain: 64, level: 64 },
    fx: { reverb: 20, chorus: 10 },
  },
  setPatch: (patch) => set({ patch }),
}));
