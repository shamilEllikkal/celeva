export type Talent = {
  slug: string;
  name: string;
  specialty: string;
  category: string;
  rating: string;
  reviews: number;
  price: string;
  image: string;
  availabilityDates?: string[];
  availabilityTimeSlots?: string[];
  eventHighlights?: string[];
  exclusiveServices?: Array<{
    title: string;
    description: string;
    price?: string;
    features: string[];
    icon?: string;
  }>;
};
