import { parseContent } from './parse-content.js';
const files = import.meta.glob('../content/{posts,projects}/*.md', { query: '?raw', import: 'default', eager: true });

export const articles = Object.entries(files).map(([path, raw]) => parseContent(raw, path));
export const posts = articles.filter(a => a.type === 'posts').sort((a, b) => b.date.localeCompare(a.date));
export const projects = [
  {
    id: 'vpn-traffic-research',
    title: 'VPN traffic detection',
    type: 'Research', thesisTag: 'MS(R) Thesis', group: 'msr', institution: 'IIT Delhi', current: true, status: 'Ongoing', period: 'July 2026 – present',
    problem: 'Which network flows use a VPN? How reliably can we identify them across protocols and the obfuscation modes offered by commercial providers?',
  },
  {
    id: 'vca-monitoring',
    title: 'Video-conferencing monitoring',
    type: 'Research', thesisTag: 'MS(R) Thesis', group: 'msr', institution: 'IIT Delhi', status: 'Completed', period: 'March – July 2026',
    problem: 'How can a campus network monitor the quality of Teams and Google Meet calls in real time, and spot signs of poor performance?',
  },
  {
    id: 'btech-major-project-nit-hamirpur',
    title: 'Legal judgment summarization',
    type: 'B.Tech major project', group: 'academic', institution: 'NIT Hamirpur', status: 'Completed', period: '',
    problem: 'Court judgments can be long and difficult to review. How can we create shorter summaries without losing their legal meaning?',
  },
  {
    id: 'stdlib-opensource-contributions',
    title: 'Scientific computing with stdlib',
    type: 'Open-source contribution', group: 'open-source', institution: 'stdlib', status: 'C · JavaScript', period: '',
    problem: 'How do we make mathematical functions accurate and consistent in C and JavaScript, including the floating-point edge cases?',
  },
];
