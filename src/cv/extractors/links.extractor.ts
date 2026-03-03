export function extractLinkedIn(text: string): string {
  const m = text.match(/https?:\/\/(www\.)?linkedin\.com\/[^\s)]+/i);
  return m?.[0] ?? '';
}

export function extractGithub(text: string): string {
  const m = text.match(/https?:\/\/(www\.)?github\.com\/[^\s)]+/i);
  return m?.[0] ?? '';
}