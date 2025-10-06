import { buildSysExMessage } from "./sysex";
import { ADDR } from "./addresses";

const MANU = [0x41];            // Roland ID (value only; no branding in UI)
const MODEL = [0x6A, 0x12];     // Placeholder model ID — replace with exact VG-88 model bytes

export function requestCurrentPatchDump(deviceId = 0x10) {
  return buildSysExMessage(MANU, deviceId, MODEL, ADDR.CURRENT_PATCH_START, []);
}

export function encodeSetParam(addr: number[], value: number[], deviceId = 0x10) {
  return buildSysExMessage(MANU, deviceId, MODEL, addr, value);
}
