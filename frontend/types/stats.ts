export type StatItem = {
  id: number;
  value: string;
  label: string;
};

export type StatsSection = {
  title?: string;
  stats: StatItem[];
};