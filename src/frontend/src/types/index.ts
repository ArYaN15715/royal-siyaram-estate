export interface Property {
  id: string;
  title: string;
  type: string;
  location: string;
  price: string;
  area: string;
  tags: string[];
  description: string;
  imageUrl: string;
  badge?: string;
}

export interface Deal {
  id: string;
  type: "Closed" | "In Progress";
  propertyDescription: string;
  location: string;
  valueRange: string;
  timestamp: string;
  isCompleted: boolean;
  imageUrl?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  propertyLabel: string;
  review: string;
  rating: number;
  avatarInitials: string;
  avatarHue: number;
}

export interface Location {
  id: string;
  name: string;
  tagline: string;
  propertyCount: number;
  imageUrl: string;
  avgPrice: string;
}

export interface Service {
  id: string;
  iconName: string;
  title: string;
  description: string;
  benefit: string;
  imageUrl: string;
  processLabel: string;
  number: string;
}
