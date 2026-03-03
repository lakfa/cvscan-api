const SKILLS = [
  'Angular','TypeScript','JavaScript','RxJS','NgRx',
  'HTML','CSS','SCSS','Node.js','NestJS','Jest',
  'Cypress','Playwright','GraphQL','REST','Docker',
  'Git','CI/CD','Azure','GCP','Firebase'
];

export function extractSkills(text: string): string[] {
  const lower = text.toLowerCase();
  const found = SKILLS.filter((s) => lower.includes(s.toLowerCase()));
  return Array.from(new Set(found)).sort((a, b) => a.localeCompare(b));
}