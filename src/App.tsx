import { useState, useEffect, useRef } from 'react';
import PhotoUpload from './components/PhotoUpload';
import { loadModels, detectFace } from './lib/faceDetection';
import { extractSkinTone } from './lib/skinToneExtractor';
import { analyzePersonalColor } from './lib/colorAnalyzer';
import AnalysisResultComponent from './components/AnalysisResult';
import ColorPalette from './components/ColorPalette';
import ClothingSimulator from './components/ClothingSimulator';
import type { AnalysisResult } from './types/color';
import './App.css';

function App() {
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [modelsReady, setModelsReady] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    loadModels().then(() => setModelsReady(true));
  }, []);

  const handleImageReady = async (canvas: HTMLCanvasElement) => {
    setLoading(true);
    setResult(null);

    try {
      if (!modelsReady) {
        await loadModels();
        setModelsReady(true);
      }

      const detection = await detectFace(canvas);
      if (!detection) {
        alert('얼굴을 찾을 수 없습니다. 정면 얼굴이 잘 보이는 사진을 사용해 주세요.');
        setLoading(false);
        return;
      }

      const skinColor = extractSkinTone(
        canvas,
        detection.landmarks,
        detection.detection.box,
      );

      const analysisResult = analyzePersonalColor(skinColor);
      setResult(analysisResult);
      setLoading(false);

      setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    } catch (error) {
      console.error('분석 오류:', error);
      alert('분석 중 오류가 발생했습니다. 다시 시도해 주세요.');
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>나의 퍼스널 컬러 찾기</h1>
        <p className="app-subtitle">
          사진 한 장으로 나에게 어울리는 색을 찾아보세요
        </p>
      </header>

      <main className="app-main">
        <PhotoUpload onImageReady={handleImageReady} />

        {!modelsReady && (
          <p className="model-loading-hint">AI 모델 로딩 중...</p>
        )}

        {loading && (
          <div className="loading">
            <div className="spinner" />
            <p>분석 중...</p>
          </div>
        )}

        <div ref={resultRef}>
          {result && (
            <>
              <AnalysisResultComponent result={result} />
              <ColorPalette season={result.season} />
              <ClothingSimulator
                season={result.season}
                skinColorHex={`rgb(${result.skinColor.r}, ${result.skinColor.g}, ${result.skinColor.b})`}
              />
            </>
          )}
        </div>
      </main>

      <footer className="app-footer">
        <p>AI 기반 퍼스널 컬러 분석 | 자연광에서 촬영한 정면 사진을 사용하면 더 정확합니다</p>
      </footer>
    </div>
  );
}

export default App;
