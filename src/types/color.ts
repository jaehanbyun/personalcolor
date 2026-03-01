export type SeasonType = 'spring' | 'summer' | 'autumn' | 'winter';
export type Undertone = 'warm' | 'cool';
export type Lightness = 'light' | 'deep';

export interface SkinToneResult {
  r: number;
  g: number;
  b: number;
}

export interface AnalysisResult {
  season: SeasonType;
  undertone: Undertone;
  lightness: Lightness;
  labValues: { L: number; a: number; b: number };
  skinColor: SkinToneResult;
}

export interface ColorInfo {
  name: string;
  nameKo: string;
  hex: string;
}

export interface SeasonPalette {
  name: string;
  nameKo: string;
  description: string;
  colors: ColorInfo[];
  bestColors: ColorInfo[];
  avoidColors: ColorInfo[];
}
