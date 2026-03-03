export function extractEmail(text: string): string {
  const m = text.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);
  return m?.[0] ?? '';
}

export function extractPhone(text: string): string {
  // MVP: support international + formats courants
  const m = text.match(/(\+?\d[\d\s().-]{7,}\d)/);
  return m?.[1]?.trim() ?? '';
}