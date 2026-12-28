export type DistrictName =
  | 'Ciutat Vella'
  | 'El Carmen'
  | 'Città delle Arti e Turia'
  | 'Ruzafa & Eixample'
  | 'El Cabanyal & Marina'
  | 'Albufera & Dintorni';

export type FoodCategory =
  | 'Ristorante di Paella'
  | 'Taberna & Tapas'
  | 'Mercado Storico'
  | 'Horchatería & Dolci';

export type VisualVariant =
  | 'serranos'
  | 'quart'
  | 'carmen'
  | 'san_nicolas'
  | 'turia'
  | 'ruzafa'
  | 'colon'
  | 'albufera'
  | 'bioparc'
  | 'dos_aguas'
  | 'estacion_nord'
  | 'plaza_redonda'
  | 'bellas_artes'
  | 'fallero'
  | 'veles_vents'
  | 'hortensia'
  | 'ayuntamiento'
  | 'almoina'
  | 'horchata'
  | 'central_bar'
  | 'montana'
  | 'agua_valencia'
  | 'cafe_madrid'
  | 'maritima'
  | 'pepica'
  | 'canalla'
  | 'daniel'
  | 'nouraco'
  | 'tapineria';

export interface Monument {
  id: string;
  kind: 'monument';
  name: string;
  district: DistrictName;
  shortDescription: string;
  audioScript: string;
  imageKeyword: string;
  imageSrc?: string;
  svgVariant?: VisualVariant;
  coordinates: [number, number];
  address: string;
  visitMinutes: number;
  nearbyFoodIds: string[];
  vtcDiscount?: boolean;
  unescoTag?: string;
}

export interface GastronomyVenue {
  id: string;
  kind: 'food';
  name: string;
  category: FoodCategory;
  district: DistrictName;
  address: string;
  signatureDish: string;
  priceRange: '€' | '€€' | '€€€';
  practicalTip: string;
  audioScript: string;
  imageKeyword: string;
  imageSrc?: string;
  svgVariant?: VisualVariant;
  coordinates: [number, number];
}

export type GuideItem = Monument | GastronomyVenue;

export interface AudioTrack {
  id: string;
  kind: 'monument' | 'food';
  title: string;
  subtitle: string;
  script: string;
  item: GuideItem;
}

export type TimeSlot =
  | 'Mattina'
  | 'Pausa Pranzo'
  | 'Pomeriggio'
  | 'Sera / Aperitivo e Cena';

export interface ItineraryStop {
  stopId: string;
  refId: string;
  refKind: 'monument' | 'food';
  timeSlot: TimeSlot;
  visitDuration: string;
  walkingFromPrev: string;
  note: string;
}

export interface ItineraryDay {
  dayNumber: number;
  title: string;
  areaSummary: string;
  stops: ItineraryStop[];
}

export interface ItineraryPlan {
  id: '2-days' | '3-days' | '4-days';
  daysCount: 2 | 3 | 4;
  title: string;
  subtitle: string;
  description: string;
  days: ItineraryDay[];
}
