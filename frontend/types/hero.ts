export type HeroButton = {
  id: number;
  label: string;
  href: string;
  targetId: string;
  path: string;
  variant: "primary" | "secondary";
};

export type HeroData = {
  title: string;
  subtitle: string;
  badge: string;
  showButtons?: boolean;
  buttons?: HeroButton[];
};