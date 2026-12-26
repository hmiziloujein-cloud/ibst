export const field = (form, key) => String(form.get(key) ?? '').trim();

export const isEmail = value => value.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

export const isPassword = value => value.length >= 8 && Buffer.byteLength(value) <= 72;

export const isId = value => /^[1-9]\d{0,8}$/.test(String(value));

export function isDay(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T12:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
}

export function isSocialUrl(value) {
  try {
    const { protocol, hostname } = new URL(value);
    return protocol === 'https:' && /(^|\.)(instagram|facebook)\.com$/.test(hostname);
  } catch {
    return false;
  }
}

/** Type réel d'une image d'après ses premiers octets, sinon null. */
export function imageType(bytes) {
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return 'image/jpeg';
  if (bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) return 'image/png';
  const ascii = (from, to) => String.fromCharCode(...bytes.slice(from, to));
  if (ascii(0, 4) === 'RIFF' && ascii(8, 12) === 'WEBP') return 'image/webp';
  return null;
}

/** Texte cherché avec ILIKE : les jokers saisis restent des caractères ordinaires. */
export const likePattern = value => `%${value.replace(/[\\%_]/g, '\\$&')}%`;
