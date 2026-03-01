# Personal Color Analysis Web App - Implementation Plan

## Context

사용자가 자신의 얼굴 사진을 업로드하면 피부톤을 분석하여 퍼스널 컬러(봄/여름/가을/겨울)를 판정하고, 추천 색상 팔레트를 보여주며, 상/하의 옷 색상 시뮬레이션을 직관적으로 제공하는 웹사이트를 만든다.

**핵심 가치**: 사진 한 장으로 "나에게 어울리는 색"을 즉시 확인하고, 옷 색상 조합을 시각적으로 탐색할 수 있는 경험.

---

## Tech Stack

| 기술 | 선택 | 이유 |
|------|------|------|
| Framework | React 19 + TypeScript | 상태 기반 UI (분석결과 → 팔레트 → 시뮬레이션 연동) |
| Build | Vite 6 | 빠른 HMR, 정적 배포 용이 |
| Face Detection | @vladmandic/face-api | 68-point 랜드마크 제공, 브라우저에서 실행 |
| Color Science | chroma-js | RGB↔CIELAB 변환, 색상 조작 |
| Deployment | 로컬 개발 (npm run dev) | 배포 없이 로컬에서 확인 |

---

## Project Structure

```
personalcolor/
├── index.html
├── vite.config.ts
├── package.json
├── public/
│   └── models/          # face-api 모델 파일 (~6MB)
├── src/
│   ├── main.tsx
│   ├── App.tsx          # 전체 상태 관리 허브
│   ├── App.css
│   ├── types/
│   │   └── color.ts     # SeasonType, SkinToneResult 등 타입
│   ├── components/
│   │   ├── PhotoUpload.tsx          # 사진 업로드 + 미리보기
│   │   ├── AnalysisResult.tsx       # 시즌 타입 + 설명 표시
│   │   ├── ColorPalette.tsx         # 추천 색상 그리드
│   │   ├── ClothingSimulator.tsx    # 시뮬레이션 메인 (상/하의 제어)
│   │   └── ClothingIllustration.tsx # SVG 인체+의류 렌더링
│   ├── lib/
│   │   ├── faceDetection.ts         # face-api 래핑
│   │   ├── skinToneExtractor.ts     # Canvas 피부색 추출
│   │   ├── colorAnalyzer.ts         # CIELAB 분석 + 시즌 판정
│   │   └── seasonData.ts            # 4시즌 팔레트 상수
│   └── assets/
│       └── clothing/                # SVG 템플릿
```

---

## Core Algorithm

### 피부톤 추출
1. face-api로 얼굴 검출 → 68-point 랜드마크 획득
2. 양쪽 뺨 + 이마 3개 영역에서 Canvas 픽셀 샘플링
3. IQR 기반 이상치 제거 → 평균 RGB 산출

### 퍼스널 컬러 판정 (2축 분류)
```
RGB → CIELAB 변환 (chroma-js)

축 1: 언더톤 = b* - (a* × 0.3)
  > 0 → Warm (노랑 우세)
  < 0 → Cool (파랑/핑크 우세)

축 2: 명도 = L*
  > 60 → Light
  < 60 → Deep

매핑:
  Warm + Light → 봄 웜톤 (Spring)
  Cool + Light → 여름 쿨톤 (Summer)
  Warm + Deep  → 가을 웜톤 (Autumn)
  Cool + Deep  → 겨울 쿨톤 (Winter)
```

### 의류 시뮬레이션
- **SVG 기반 일러스트** (Option C): 미리 디자인된 인체 실루엣 + 상/하의 SVG
- fill 레이어와 outline 레이어를 분리하여 CSS로 동적 색상 변경
- 팔레트 색상 클릭 → 즉시 시뮬레이션 반영

---

## UI 레이아웃 (단일 페이지, 섹션 스크롤)

```
[헤더] "나의 퍼스널 컬러 찾기"

[1. 사진 업로드] 드래그&드롭 + 파일 선택 + 모바일 카메라
[2. 분석 결과]   시즌 타입 뱃지 + 설명 + CIELAB 수치
[3. 추천 팔레트] Best Colors / Full Palette / Avoid Colors
[4. 코디 시뮬레이션] 상의/하의 독립 색상 선택 + SVG 일러스트 실시간 반영
```

---

## Implementation Phases

### Phase 1: 프로젝트 뼈대 + 사진 업로드 ✅ 완료
- [x] Vite + React + TS 초기화
- [x] 의존성 설치 (@vladmandic/face-api, chroma-js)
- [x] face-api 모델 파일 다운로드 (public/models/)
- [x] 타입 정의 (src/types/color.ts)
- [x] PhotoUpload 컴포넌트 (드래그&드롭, 파일 선택, 모바일 카메라, 640px 리사이즈)
- [x] 기본 레이아웃 + App.tsx 상태 관리 구조
- [x] 모바일 반응형 CSS (한국어 폰트 스택 포함)
- [x] 빌드 검증 완료

### Phase 2: 얼굴 검출 + 피부톤 추출 ✅ 완료
- [x] faceDetection.ts (face-api 래핑, 모델 로드 + 얼굴 검출)
- [x] skinToneExtractor.ts (68-point 랜드마크 기반 뺨/이마 3영역 샘플링, IQR 이상치 제거)
- [x] App.tsx에 분석 로직 연결

### Phase 3: 컬러 판정 + 결과 UI ✅ 완료
- [x] colorAnalyzer.ts (CIELAB 2축 분류: warmScore + L* 임계값)
- [x] seasonData.ts (4시즌 팔레트 데이터 - 각 12색+best4+avoid4)
- [x] AnalysisResult 컴포넌트 (시즌 배지, 설명, CIELAB 수치, 피부색 스왓치)
- [x] ColorPalette 컴포넌트 (Best/Full/Avoid 그리드, 클릭 선택 지원)

### Phase 4: 의류 시뮬레이션 ✅ 완료
- [x] SVG 인체 실루엣 + 상의/하의 템플릿 제작 (ClothingIllustration.tsx)
- [x] ClothingSimulator 컴포넌트 (상/하의 토글, 컬러 피커, 퀵 팔레트)
- [x] App.tsx에 통합 + CSS 스타일 추가
- [x] 팔레트 중복 제거 (bestColors + colors 합산 시 dedup)
- [x] 모바일 반응형 대응
- [x] 빌드 검증 완료

### Phase 5: 폴리싱 ✅ 완료
- [x] 결과 자동 스크롤 (scrollIntoView smooth)
- [x] fadeInUp 애니메이션 (결과/팔레트/시뮬레이터 섹션)
- [x] 미사용 state 제거 (imageCanvas)
- [x] 모델 로딩 인디케이터
- [x] 터치 디바이스 hover 처리 (@media hover:none)
- [x] Footer 추가
- [x] 빌드 검증 완료

---

## Verification

1. **사진 업로드**: 다양한 이미지 포맷(JPG, PNG, HEIC) + 모바일 카메라 촬영 테스트
2. **얼굴 검출**: 정면, 약간 기울인 얼굴, 안경 착용 등 케이스 테스트
3. **컬러 판정**: 알려진 퍼스널 컬러를 가진 사진으로 판정 정확도 확인
4. **시뮬레이션**: 상/하의 색상 독립 변경, 팔레트 클릭 즉시 반영 확인
5. **반응형**: 모바일(375px), 태블릿(768px), 데스크톱(1280px) 레이아웃 확인
6. `npm run dev` → 로컬 개발 서버에서 전체 플로우 동작 확인

---

## Critical Files

- `src/lib/colorAnalyzer.ts` - 핵심 알고리즘 (CIELAB 변환 + 4시즌 판정)
- `src/lib/skinToneExtractor.ts` - 피부색 추출 (68-point 랜드마크 기반)
- `src/lib/faceDetection.ts` - face-api 래핑 (TF.js + Vite 호환성)
- `src/components/ClothingIllustration.tsx` - SVG 의류 렌더링
- `src/App.tsx` - 전체 상태 흐름 관리
