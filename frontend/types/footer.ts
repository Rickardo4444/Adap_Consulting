export type FooterLink = {
  id: number;
  label: string;
  href: string;
  targetId?: string;
  path: string;
};

export type FooterService = {
  id: number;
  label: string;
  href?: string;
  targetId?: string;
  path?: string;
};

export type LegalLink = {
  id: number;
  label: string;
};

export type FooterData = {
  ctaTitle: string;
  ctaSubtitle: string;
  ctaButtonText: string;

  companyTitle: string;
  companyName: string;
  companyDescription: string;

  servicesTitle: string;
  services: FooterService[];

  companyLinksTitle: string;
  companyLinks: FooterLink[];

  contactTitle: string;
  email: string;
  phone: string;
  location: string;

  copyright: string;

  legalLinks: LegalLink[];
};