export interface NavLink {
  id: string;
  label: string;
  active?: boolean;
}

export interface StatItem {
  id: string;
  label: string;
  value: string;
  unit?: string;
  description: string;
}

export interface SlideData {
  id: string;
  title: string;
  subtitle: string;
  eyebrow: string;
  tagline: string;
  leftDesc: string;
  rightDesc: string;
  activeUsers: string;
  gamesOnline: string;
}
