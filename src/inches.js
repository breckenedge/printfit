export function parseInches(input) {
  const text = input.trim().replace(/\s*(?:in|"|\u2033)$/i, '').replace(',', '.')
  if (/^(?:\d+\.?\d*|\.\d+)$/.test(text)) return Number(text)

  const fraction = /^(?:(\d+)(?:\s*\+\s*|\s+|-))?(\d+)\s*\/\s*(\d+)$/.exec(text)
  if (!fraction) return NaN
  const [, whole = '0', numerator, denominator] = fraction
  if (!Number.isFinite(+denominator) || +denominator === 0) return NaN
  return Number(whole) + numerator / denominator
}
