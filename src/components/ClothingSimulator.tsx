import { useState } from 'react';
import ClothingIllustration from './ClothingIllustration';
import type { SeasonType } from '../types/color';
import { SEASON_DATA } from '../lib/seasonData';

interface Props {
  season: SeasonType;
  skinColorHex: string;
}

export default function ClothingSimulator({ season, skinColorHex }: Props) {
  const [topColor, setTopColor] = useState('#FFFFFF');
  const [bottomColor, setBottomColor] = useState('#1a1a2e');
  const [activeGarment, setActiveGarment] = useState<'top' | 'bottom'>('top');

  const data = SEASON_DATA[season];
  const handlePaletteClick = (hex: string) => {
    if (activeGarment === 'top') setTopColor(hex);
    else setBottomColor(hex);
  };

  const handleColorInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (activeGarment === 'top') setTopColor(e.target.value);
    else setBottomColor(e.target.value);
  };

  const seen = new Set<string>();
  const paletteColors = data.bestColors.concat(data.colors.slice(0, 8)).filter((color) => {
    if (seen.has(color.hex)) return false;
    seen.add(color.hex);
    return true;
  });

  return (
    <section className="simulator-section">
      <h2 className="section-title">코디 시뮬레이션</h2>

      <div className="simulator-layout">
        <div className="simulator-illustration">
          <ClothingIllustration
            topColor={topColor}
            bottomColor={bottomColor}
            skinColor={skinColorHex}
          />
        </div>

        <div className="simulator-controls">
          <div className="garment-toggle">
            <button
              className={`toggle-btn ${activeGarment === 'top' ? 'active' : ''}`}
              onClick={() => setActiveGarment('top')}
            >
              <span className="toggle-swatch" style={{ backgroundColor: topColor }} />
              상의
            </button>
            <button
              className={`toggle-btn ${activeGarment === 'bottom' ? 'active' : ''}`}
              onClick={() => setActiveGarment('bottom')}
            >
              <span className="toggle-swatch" style={{ backgroundColor: bottomColor }} />
              하의
            </button>
          </div>

          <div className="color-input-row">
            <label className="color-input-label">직접 선택</label>
            <input
              type="color"
              value={activeGarment === 'top' ? topColor : bottomColor}
              onChange={handleColorInput}
              className="color-input"
            />
          </div>

          <div className="quick-palette">
            <p className="quick-palette-label">추천 색상으로 빠른 적용</p>
            <div className="quick-palette-grid">
              {paletteColors.map((color) => (
                <button
                  key={color.hex}
                  className={`quick-swatch ${
                    (activeGarment === 'top' ? topColor : bottomColor) === color.hex ? 'active' : ''
                  }`}
                  style={{ backgroundColor: color.hex }}
                  onClick={() => handlePaletteClick(color.hex)}
                  title={color.nameKo}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
