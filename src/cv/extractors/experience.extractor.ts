export function extractExperiencesMvp(text: string) {
  const lines = text.split('\n').map(l => l.trim()).filter(Boolean);

  const looksLikeDateRange = (l: string) =>
    /\b(20\d{2}|19\d{2})\b/.test(l) && /-|–|—|to/i.test(l);

  const exps: any[] = [];

  for (let i = 0; i < lines.length; i++) {
    if (looksLikeDateRange(lines[i])) {
      exps.push({
        title: lines[i - 1] ?? '',
        company: lines[i - 2] ?? '',
        startDate: '',
        endDate: '',
        description: '',
      });
    }
  }

  return exps.slice(0, 6);
}