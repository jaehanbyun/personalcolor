import chroma from 'chroma-js';
import type { SkinToneResult, AnalysisResult, SeasonType, Undertone, Lightness } from '../types/color';

export function analyzePersonalColor(skinColor: SkinToneResult): AnalysisResult {
  const { r, g, b } = skinColor;
  const [L, a, bVal] = chroma(r, g, b).lab();

  // Axis 1: Undertone - b* (yellow) vs a* (red/pink)
  const warmScore = bVal - (a * 0.3);
  const undertone: Undertone = warmScore > 0 ? 'warm' : 'cool';

  // Axis 2: Lightness - L* threshold for Korean skin tones
  const lightness: Lightness = L > 60 ? 'light' : 'deep';

  // Season mapping
  const seasonMap: Record<string, SeasonType> = {
    'warm-light': 'spring',
    'cool-light': 'summer',
    'warm-deep': 'autumn',
    'cool-deep': 'winter',
  };

  const season = seasonMap[`${undertone}-${lightness}`];

  return {
    season,
    undertone,
    lightness,
    labValues: { L, a, b: bVal },
    skinColor,
  };
}
