export interface PillarInfo {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  concept1: string;
  concept1Desc: string;
  concept2: string;
  concept2Desc: string;
  icon3D: string; // Tailwind 3D visual description/styles
}

export interface ServiceItem {
  title: string;
  description: string;
  iconName: string;
}

export interface ServiceCategory {
  title: string;
  subtitle: string;
  description: string;
  badge: string;
  items: ServiceItem[];
}

export interface PackageItem {
  title: string;
  subtitle: string;
  priceType: string;
  description: string;
  features: string[];
  ctaText: string;
}

export interface BlockageArea {
  id: string;
  name: string;
  category: 'personal' | 'business';
  initialCoherence: number;
  weakness: string;
  alignmentMethod: string;
  steps: string[];
}
