function format(value, positive, negative, decimals) {
  // Round in the smallest unit first, so 59.99" never becomes 60.0"
  const f = 10 ** decimals;
  const units = Math.round(Math.abs(value) * 3600 * f);
  const deg = Math.floor(units / (3600 * f));
  const min = Math.floor((units % (3600 * f)) / (60 * f));
  const sec = ((units % (60 * f)) / f).toFixed(decimals);
  return `${deg}°${min}'${sec}"${value < 0 ? negative : positive}`;
}

/** Decimal degrees to a DMS string. */
function toDMS(lat, lng, decimals = 1) {
  return `${format(lat, 'N', 'S', decimals)} ${format(lng, 'E', 'W', decimals)}`;
}

/** DMS string to { lat, lng }. Minutes and seconds are optional. */
function fromDMS(text) {
  const re = /(\d+(?:\.\d+)?)\s*°\s*(?:(\d+(?:\.\d+)?)\s*['′’]\s*)?(?:(\d+(?:\.\d+)?)\s*["″”]\s*)?([NSEW])/gi;
  const out = {};
  for (const [, d, m = 0, s = 0, h] of text.matchAll(re)) {
    const dir = h.toUpperCase();
    const value = +d + m / 60 + s / 3600;
    out[dir === 'N' || dir === 'S' ? 'lat' : 'lng'] = dir === 'S' || dir === 'W' ? -value : value;
  }
  if (out.lat === undefined || out.lng === undefined) throw new Error(`Invalid DMS: ${text}`);
  return out;
}

module.exports = { toDMS, fromDMS };
