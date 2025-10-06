export interface AmpSection {
  gain: number;    // 0..100
  level: number;   // 0..100
}

export interface FxSection {
  reverb: number;  // 0..100
  chorus: number;  // 0..100
}

export interface Patch {
  name: string;
  amp: AmpSection;
  fx:  FxSection;
  // TODO: add COSM GT, EQ, Pickup, etc.
}
