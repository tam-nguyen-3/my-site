// Skills shown alongside experience on the home page, grouped by kind.
// Edit the items in each group — they render as pills in array order.

export interface SkillGroup {
  label: string;
  items: string[];
}

export const skills: SkillGroup[] = [
  { label: 'Languages', items: ['TypeScript', 'JavaScript', 'Ruby', 'Python', 'Java', 'Go'] },
  { label: 'Frameworks', items: ['React', 'Next.js', 'Node.js', 'Ruby on Rails', 'Astro'] },
  { label: 'Tools', items: ['Git', 'Docker', 'SQLite', 'Figma'] },
];
