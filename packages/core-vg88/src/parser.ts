import type { Patch } from "./model";

function isPrintable(b: number) {
  return b >= 32 && b <= 126;
}

function asciiFrom(bytes: Uint8Array) {
  return Array.from(bytes)
    .map((b) => (isPrintable(b) ? String.fromCharCode(b) : " "))
    .join("");
}

function findBestName(bytes: Uint8Array): string | null {
  const ascii = asciiFrom(bytes);
  // look for typical patch-like fragments
  const match = ascii.match(/([A-Z0-9+_.\- ]{4,16})/g);
  if (!match) return null;

  // prefer strings with a + or – sign (like GK-2A, LP+GK, etc.)
  const best = match.sort((a, b) => {
    const score = (s: string) => {
      let sc = s.length;
      if (/[+\-]/.test(s)) sc += 10;
      if (/[A-Z]/.test(s)) sc += 5;
      return sc;
    };
    return score(b) - score(a);
  })[0];

  return best?.trim() || null;
}

export function parsePatchDump(bytes: Uint8Array): Patch | null {
  if (bytes.length < 20) return null;
  if (bytes[0] !== 0xF0 || bytes[1] !== 0x41 || bytes.at(-1) !== 0xF7) return null;

  const name = findBestName(bytes) || "Unnamed Patch";

  // Basic params until full map known
  const dataStart = 8;
  const gainByte = bytes[dataStart + 5] ?? 64;
  const levelByte = bytes[dataStart + 6] ?? 64;

  return {
    name,
    amp: { gain: gainByte, level: levelByte },
    fx: { reverb: 20, chorus: 10 },
  };
}
