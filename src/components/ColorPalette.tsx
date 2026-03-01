import type { SeasonType, ColorInfo } from '../types/color';
import { SEASON_DATA } from '../lib/seasonData';

interface Props {
  season: SeasonType;
  onColorSelect?: (hex: string) => void;
  selectedColor?: string;
}

function ColorSwatch({ color, onClick, isSelected, size = 'normal' }: {
  color: ColorInfo;
  onClick?: () => void;
  isSelected?: boolean;
  size?: 'normal' | 'large';
}) {
  return (
    <button
      className={`color-swatch ${size} ${isSelected ? 'selected' : ''}`}
      style={{ backgroundColor: color.hex }}
      onClick={onClick}
      title={`${color.nameKo} (${color.hex})`}
    >
      <span className="swatch-name">{color.nameKo}</span>
    </button>
  );
}

export default function ColorPalette({ season, onColorSelect, selectedColor }: Props) {
  const data = SEASON_DATA[season];

  return (
    <section className="palette-section">
      <h2 className="section-title">추천 컬러 팔레트</h2>

      <div className="palette-group">
        <h3 className="palette-label">Best Colors</h3>
        <div className="palette-grid best">
          {data.bestColors.map((color) => (
            <ColorSwatch
              key={color.hex}
              color={color}
              size="large"
              isSelected={selectedColor === color.hex}
              onClick={() => onColorSelect?.(color.hex)}
            />
          ))}
        </div>
      </div>

      <div className="palette-group">
        <h3 className="palette-label">추천 팔레트</h3>
        <div className="palette-grid">
          {data.colors.map((color) => (
            <ColorSwatch
              key={color.hex}
              color={color}
              isSelected={selectedColor === color.hex}
              onClick={() => onColorSelect?.(color.hex)}
            />
          ))}
        </div>
      </div>

      <div className="palette-group avoid">
        <h3 className="palette-label">피해야 할 색상</h3>
        <div className="palette-grid">
          {data.avoidColors.map((color) => (
            <ColorSwatch
              key={color.hex}
              color={color}
              onClick={() => onColorSelect?.(color.hex)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
