import { create } from 'zustand';
import type { Patch } from '@v-editor/core-vg88';


const defaultPatch: Patch = {
  name: 'Init',
  amp: { gain: 50, level: 50 },
  fx: { reverb: 20, chorus: 10 },
};

type State = {
  patch: Patch;
  setName: (n: string) => void;
  setAmp: (p: Partial<Patch['amp']>) => void;
  /** NEW: replace the whole patch */
  setPatch: (p: Patch) => void;
};

export const usePatchStore = create<State>((set) => ({
  patch: defaultPatch,
  setName: (name) => set((s) => ({ patch: { ...s.patch, name } })),
  setAmp: (partial) =>
    set((s) => ({ patch: { ...s.patch, amp: { ...s.patch.amp, ...partial } } })),
  setPatch: (p) => set(() => ({ patch: p })), // NEW
}));