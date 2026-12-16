// The five people who built SellerFlow. Names and role titles are the README's
// "Team Information" table; "built" lists each person's README contributions, checked
// against git ownership (see README → "Team evidence"). Nothing here is invented.
export type Member = {
  id: 'yahya' | 'oussama' | 'soufiane' | 'naoufal' | 'ayoub';
  name: string;
  first: string;
  initials: string;
  photo?: string;
  role: string;
  /** what this person built, in customer words */
  built: string[];
  /** avatar gradient */
  tint: [string, string];
};

export const TEAM: Member[] = [
  { id: 'yahya', name: 'Yahya El Maachi', first: 'Yahya', initials: 'YE', role: 'Product Owner', tint: ['#5546e5', '#763eeb'], photo: 'assets/yahya.jpg',
    built: ['Product vision', 'Accounting engine: journal, VAT, CPC, Bilan', 'Security: Vault, firewall, HTTPS'] },
  { id: 'oussama', name: 'Oussama Farah', first: 'Oussama', initials: 'OF', role: 'Project Manager', tint: ['#f59e2b', '#f0713c'], photo: 'assets/oussama.jpg',
    built: ['Project coordination', 'Purchases, suppliers, settings, help', 'EN · FR · ES, health checks, backups'] },
  { id: 'soufiane', name: 'Soufiane Baghdadi', first: 'Soufiane', initials: 'SB', role: 'Tech Lead', tint: ['#0d9488', '#14b8a6'], photo: 'assets/soufiane.jpg',
    built: ['Technical decisions', 'AI assistant and photo tagging', 'Dashboard, analytics, landing page'] },
  { id: 'naoufal', name: 'Naoufal Bougrine', first: 'Naoufal', initials: 'NB', photo: 'assets/naoufal.png', role: 'Developer', tint: ['#4f46e5', '#a998fa'],
    built: ['Caisse: sessions, checkout, cash and TPE', 'Sales and refunds', 'Inventory, stock movements, import'] },
  { id: 'ayoub', name: 'Ayoub Ameur', first: 'Ayoub', initials: 'AA', role: 'Developer', tint: ['#be185d', '#f472b6'], photo: 'assets/ayoub.png',
    built: ['Sign-in, Google sign-in, password reset', 'Employees and email invitations', 'Permission matrix and guard'] },
];

export const member = (id: Member['id']) => TEAM.find((m) => m.id === id)!;
