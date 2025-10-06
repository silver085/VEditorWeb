/**
 * Partial address map (PLACEHOLDER VALUES).
 * Replace with real VG-88 addresses from headers/spec.
 * Using a typed helper for safer usage.
 */
export const ADDR = {
  // --- Patch area ---
  CURRENT_PATCH_START: [0x00, 0x00, 0x00, 0x00],

  // --- Amp section ---
  AMP_GAIN:  [0x01, 0x10, 0x00, 0x05],  // Example only
  AMP_LEVEL: [0x01, 0x10, 0x00, 0x06],

  // --- FX section ---
  FX_REVERB: [0x02, 0x20, 0x00, 0x01],
  FX_CHORUS: [0x02, 0x20, 0x00, 0x02],
} as const;
