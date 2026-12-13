/** Lower-case and remove accents, so "mais" finds "maïs" and "secheresse" finds "sécheresse". */
export function normalize(value: string) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
}
