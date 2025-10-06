import { create } from "zustand";

interface PatchState {
  patch: any;
  setPatch: (patch: any) => void;
}

export const usePatchStore = create<PatchState>((set) => ({
  patch: { name: "Unnamed Patch", amp: { gain: 64, level: 64 }, fx: {} },
  setPatch: (patch) => set({ patch }),
}));
