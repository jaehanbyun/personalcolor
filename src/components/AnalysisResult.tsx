import type { AnalysisResult as AnalysisResultType } from '../types/color';
import { SEASON_DATA } from '../lib/seasonData';

interface Props {
  result: AnalysisResultType;
}

const SEASON_COLORS: Record<string, { bg: string; text: string }> = {
  spring: { bg: '#FFF0E6', text: '#FF7F50' },
  summer: { bg: '#F0E6FF', text: '#7B68EE' },
  autumn: { bg: '#F5E6D0', text: '#B7410E' },
  winter: { bg: '#E6E6F5', text: '#000080' },
};

export default function AnalysisResult({ result }: Props) {
  const seasonData = SEASON_DATA[result.season];
  const seasonColor = SEASON_COLORS[result.season];
  const { skinColor, labValues, undertone } = result;
  const skinHex = `rgb(${skinColor.r}, ${skinColor.g}, ${skinColor.b})`;

  return (
    <section className="result-section">
      <h2 className="section-title">분석 결과</h2>

      <div className="result-card">
        <div className="season-badge" style={{ backgroundColor: seasonColor.bg, color: seasonColor.text }}>
          {seasonData.nameKo}
        </div>

        <p className="result-description">{seasonData.description}</p>

        <div className="result-details">
          <div className="detail-item">
            <span className="detail-label">추출된 피부색</span>
            <div className="skin-swatch" style={{ backgroundColor: skinHex }} />
          </div>
          <div className="detail-item">
            <span className="detail-label">언더톤</span>
            <span className="detail-value">
              {undertone === 'warm' ? '웜톤 (Warm)' : '쿨톤 (Cool)'}
            </span>
          </div>
          <div className="detail-item">
            <span className="detail-label">LAB 수치</span>
            <span className="detail-value detail-lab">
              L*{labValues.L.toFixed(1)} a*{labValues.a.toFixed(1)} b*{labValues.b.toFixed(1)}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
