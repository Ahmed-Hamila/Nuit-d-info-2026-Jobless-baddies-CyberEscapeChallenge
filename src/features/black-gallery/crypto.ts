/**
 * Client-side answer normalization and SHA-256 hash verification.
 * Uses the browser's built-in Web Crypto API (`crypto.subtle.digest`) as primary,
 * with a pure TypeScript SHA-256 fallback for non-HTTPS LAN dev origins.
 *
 * No plain-text solutions are stored in source code.
 */

const K = new Uint32Array([
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
  0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
  0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
  0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
  0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
  0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
  0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
]);

function rotr(x: number, n: number): number {
  return (x >>> n) | (x << (32 - n));
}

function fallbackSha256Hex(bytes: Uint8Array): string {
  let h0 = 0x6a09e667;
  let h1 = 0xbb67ae85;
  let h2 = 0x3c6ef372;
  let h3 = 0xa54ff53a;
  let h4 = 0x510e527f;
  let h5 = 0x9b05688c;
  let h6 = 0x1f83d9ab;
  let h7 = 0x5be0cd19;

  const bitLen = bytes.length * 8;
  const padLen = ((bytes.length + 9 + 63) & ~63);
  const padded = new Uint8Array(padLen);
  padded.set(bytes);
  padded[bytes.length] = 0x80;
  const view = new DataView(padded.buffer);
  view.setUint32(padLen - 8, Math.floor(bitLen / 0x100000000), false);
  view.setUint32(padLen - 4, bitLen >>> 0, false);

  const w = new Uint32Array(64);
  for (let offset = 0; offset < padLen; offset += 64) {
    for (let i = 0; i < 16; i++) {
      w[i] = view.getUint32(offset + i * 4, false);
    }
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
      const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
    }

    let a = h0, b = h1, c = h2, d = h3, e = h4, f = h5, g = h6, h = h7;
    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const temp1 = (h + S1 + ch + K[i] + w[i]) >>> 0;
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (S0 + maj) >>> 0;

      h = g;
      g = f;
      f = e;
      e = (d + temp1) >>> 0;
      d = c;
      c = b;
      b = a;
      a = (temp1 + temp2) >>> 0;
    }

    h0 = (h0 + a) >>> 0;
    h1 = (h1 + b) >>> 0;
    h2 = (h2 + c) >>> 0;
    h3 = (h3 + d) >>> 0;
    h4 = (h4 + e) >>> 0;
    h5 = (h5 + f) >>> 0;
    h6 = (h6 + g) >>> 0;
    h7 = (h7 + h) >>> 0;
  }

  return [h0, h1, h2, h3, h4, h5, h6, h7]
    .map((v) => v.toString(16).padStart(8, "0"))
    .join("");
}

export function normalizeAnswer(raw: string): string {
  return raw.trim().toLowerCase().replace(/\s+/g, " ");
}

export function normalizeCompact(raw: string): string {
  return raw.trim().toLowerCase().replace(/[^a-z0-9.]/g, "");
}

export async function sha256Hex(text: string): Promise<string> {
  const encoded = new TextEncoder().encode(text);
  if (typeof globalThis !== "undefined" && globalThis.crypto?.subtle) {
    const hashBuffer = await globalThis.crypto.subtle.digest("SHA-256", encoded);
    return Array.from(new Uint8Array(hashBuffer))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  }
  return fallbackSha256Hex(encoded);
}

/**
 * Stage 1 valid password hashes (normalized spaced & unspaced variants).
 */
const STAGE_1_HASHES = new Set([
  "0d2ebb7a5c0352e9733d3ca341ea3a3eeb88b0c4542603b6259dbb7e210e11e4",
  "dbb9e388794669d29b2224ba8dd330cdc861dd310b3e1cecf10de8db295b17df",
]);

/**
 * Stage 2 valid seal key hashes (6 distinct seals, order-independent).
 */
export const STAGE_2_SEAL_HASHES: readonly string[] = [
  "ac9bf66e2c79087a552015fcef5c1818ab17f86ca71b1c3e84c90d058bc1fbdc",
  "bf5a7ba3d40dae12b4af757ad86a445da52ce6a6447f7400950dbc082013574d",
  "21f6ae62dfe7f6533176c01087feba013d31d3c02859bbfa1f32a58dddcf7717",
  "049655db005ad0c2b9e4212f051ab4b75f9a51774a0147a51ab426b4d8ef80e5",
  "3781061883faf754babc524ad02f922c806670f242b0157f9191579fcd0f920e",
  "71dce456c1acb7aa70605f739e27594cd73fcdcd9a7d1ce767292eb336fa8c96",
];

/**
 * Stage 3 valid origin IP hash.
 */
const STAGE_3_TARGET_HASH =
  "bfeb4c6192985efa05e7fa0740ac45708a515e569e7edaec7fc060ff72b44a0c";

export async function verifyStage1Password(input: string): Promise<boolean> {
  const spacedHash = await sha256Hex(normalizeAnswer(input));
  if (STAGE_1_HASHES.has(spacedHash)) return true;
  const compactHash = await sha256Hex(normalizeCompact(input));
  return STAGE_1_HASHES.has(compactHash);
}

export async function verifyStage2Seal(
  input: string
): Promise<{ valid: boolean; sealHash: string }> {
  const cleaned = normalizeAnswer(input);
  const directHash = await sha256Hex(cleaned);
  if (STAGE_2_SEAL_HASHES.includes(directHash)) {
    return { valid: true, sealHash: directHash };
  }
  const afterColon = cleaned.includes(":")
    ? normalizeAnswer(cleaned.split(":").pop() ?? "")
    : "";
  if (afterColon) {
    const colonHash = await sha256Hex(afterColon);
    if (STAGE_2_SEAL_HASHES.includes(colonHash)) {
      return { valid: true, sealHash: colonHash };
    }
  }
  return { valid: false, sealHash: directHash };
}

export async function verifyStage3Ip(input: string): Promise<boolean> {
  const cleaned = normalizeAnswer(input);
  const hash = await sha256Hex(cleaned);
  return hash === STAGE_3_TARGET_HASH;
}
