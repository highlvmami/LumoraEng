// K6: hesapsız yedek — durumu taşınabilir bir koda çevir / koddan geri yükle.
// Platformdan bağımsız UTF-8 base64 (btoa/atob RN'de güvenilir değil).
const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';

function bytesToB64(bytes: number[]): string {
  let out = '';
  for (let i = 0; i < bytes.length; i += 3) {
    const b0 = bytes[i];
    const b1 = bytes[i + 1];
    const b2 = bytes[i + 2];
    out += CHARS[b0 >> 2];
    out += CHARS[((b0 & 3) << 4) | (b1 !== undefined ? b1 >> 4 : 0)];
    out += b1 !== undefined ? CHARS[((b1 & 15) << 2) | (b2 !== undefined ? b2 >> 6 : 0)] : '=';
    out += b2 !== undefined ? CHARS[b2 & 63] : '=';
  }
  return out;
}

function b64ToBytes(str: string): number[] {
  const clean = str.replace(/[^A-Za-z0-9+/]/g, '');
  const bytes: number[] = [];
  for (let i = 0; i < clean.length; i += 4) {
    const e0 = CHARS.indexOf(clean[i]);
    const e1 = CHARS.indexOf(clean[i + 1]);
    const e2 = CHARS.indexOf(clean[i + 2]);
    const e3 = CHARS.indexOf(clean[i + 3]);
    bytes.push((e0 << 2) | (e1 >> 4));
    if (e2 !== -1) bytes.push(((e1 & 15) << 4) | (e2 >> 2));
    if (e3 !== -1) bytes.push(((e2 & 3) << 6) | e3);
  }
  return bytes;
}

const PREFIX = 'LUMORA1:';

export function encodeBackup(obj: unknown): string {
  const json = JSON.stringify(obj);
  const bytes = Array.from(new TextEncoder().encode(json));
  return PREFIX + bytesToB64(bytes);
}

export function decodeBackup(code: string): any {
  const trimmed = code.trim();
  const body = trimmed.startsWith(PREFIX) ? trimmed.slice(PREFIX.length) : trimmed;
  const bytes = b64ToBytes(body);
  const json = new TextDecoder().decode(new Uint8Array(bytes));
  const obj = JSON.parse(json);
  if (!obj || typeof obj !== 'object' || obj.v !== 1) throw new Error('Geçersiz yedek');
  return obj;
}
