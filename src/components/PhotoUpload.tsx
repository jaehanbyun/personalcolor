import { useRef, useState, useCallback } from 'react';

interface PhotoUploadProps {
  onImageReady: (canvas: HTMLCanvasElement) => void;
}

const MAX_SIZE = 640;

function resizeImageToCanvas(img: HTMLImageElement): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  let { width, height } = img;

  if (width > height) {
    if (width > MAX_SIZE) {
      height = Math.round((height * MAX_SIZE) / width);
      width = MAX_SIZE;
    }
  } else {
    if (height > MAX_SIZE) {
      width = Math.round((width * MAX_SIZE) / height);
      height = MAX_SIZE;
    }
  }

  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;
  ctx.drawImage(img, 0, 0, width, height);
  return canvas;
}

export default function PhotoUpload({ onImageReady }: PhotoUploadProps) {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [canvas, setCanvas] = useState<HTMLCanvasElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback(
    (file: File) => {
      if (!file.type.startsWith('image/')) return;

      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        const resized = resizeImageToCanvas(img);
        setCanvas(resized);
        setPreviewUrl(resized.toDataURL());
        URL.revokeObjectURL(url);
      };
      img.src = url;
    },
    []
  );

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  };

  const handleAnalyze = () => {
    if (canvas) onImageReady(canvas);
  };

  const handleReset = () => {
    setPreviewUrl(null);
    setCanvas(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <section className="upload-section">
      {!previewUrl ? (
        <div
          className={`upload-area ${isDragging ? 'dragging' : ''}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
        >
          <div className="upload-icon">📷</div>
          <p className="upload-text">사진을 드래그하거나 클릭하여 업로드</p>
          <p className="upload-hint">정면 얼굴이 잘 보이는 사진을 사용해 주세요</p>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            capture="user"
            onChange={handleFileChange}
            hidden
          />
        </div>
      ) : (
        <div className="preview-area">
          <img src={previewUrl} alt="업로드된 사진" className="preview-image" />
          <div className="preview-actions">
            <button className="btn btn-secondary" onClick={handleReset}>
              다시 선택
            </button>
            <button className="btn btn-primary" onClick={handleAnalyze}>
              분석하기
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
