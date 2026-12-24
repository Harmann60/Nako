export const savedKey = 'nako-shortlist-v1';

export function readShortlist() {
  try {
    const value = JSON.parse(localStorage.getItem(savedKey));
    if (Array.isArray(value)) return value.filter((item) => typeof item === 'string');
  } catch {
    // The list remains usable in private windows.
  }
  return [];
}
