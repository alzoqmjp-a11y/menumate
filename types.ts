export enum SpicinessLevel {
  NONE = '안 매움',
  MILD = '약간 매움',
  MEDIUM = '매움',
  HOT = '아주 매움'
}

export enum CuisineType {
  KOREAN = '한식',
  CHINESE = '중식',
  JAPANESE = '일식',
  WESTERN = '양식',
  ASIAN = '동남아/기타',
  ANY = '상관없음'
}

export enum Mood {
  COMFORT = '편안한 집밥',
  SPECIAL = '특별한 날',
  QUICK = '빠르고 간편하게',
  HEALTHY = '건강식/다이어트',
  DRINKING = '술안주 겸용'
}

export enum DiningOption {
  COOKING = '직접 요리',
  DELIVERY = '배달',
  EAT_OUT = '외식',
  ANY = '상관없음'
}

export interface UserPreferences {
  spiciness: SpicinessLevel;
  cuisine: CuisineType;
  mood: Mood;
  diningOption: DiningOption;
  additionalRequest: string; // Changed from excludedIngredients to generic text
}

export interface Recommendation {
  category: 'COOKING' | 'DELIVERY' | 'EAT_OUT'; // Type of recommendation
  name: string;
  description: string;
  reasoning: string;
  timeEstimate: string; // "30분 요리" or "40분 배달"
  difficultyOrAccessibility: string; // "쉬움" or "배달비 저렴" or "주변에 많음"
  calories: string;
  components: string[]; // Ingredients OR Recommended Menu Items to order
  guide: string[]; // Recipe steps OR Ordering tips/Search keywords
}

export type ViewState = 'LANDING' | 'PREFERENCES' | 'LOADING' | 'RESULTS';