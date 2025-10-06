export type Byte = number;

export const SYSEX_START = 0xF0;
export const SYSEX_END   = 0xF7;

// Roland-style 7-bit checksum: (128 - (sum & 0x7F)) & 0x7F
export function rolandChecksum(bytes: Uint8Array): Byte {
  let sum = 0;
  for (const b of bytes) sum = (sum + (b & 0x7F)) & 0x7F;
  return (128 - sum) & 0x7F;
}

export function buildSysExMessage(
  manufacturerId: readonly number[],
  deviceId: number,
  modelId: readonly number[],
  addr: readonly number[],
  data: readonly number[]
): Uint8Array {
  const header = [SYSEX_START, ...manufacturerId, deviceId, ...modelId];
  const body = [...addr, ...data];
  const chk = rolandChecksum(new Uint8Array(body));
  return new Uint8Array([...header, ...body, chk, SYSEX_END]);
}
