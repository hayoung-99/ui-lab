---
name: Aqua Vessel
description: 회색 스튜디오 접시 위에 보이지 않는 수족관에 갇힌 물 덩어리를 올리고, 유리 패널 하나로 물과 빛을 조절하는 실시간 3D 무대
colors:
  studio-floor: '#d3d3d5'
  studio-floor-dark: '#151517'
  stage-well: '#dcdcde'
  stage-well-dark: '#1d1d21'
  scene-top: '#e4e5e8'
  scene-bottom: '#d2d3d6'
  scene-floor: '#dadbde'
  scene-top-dark: '#24252a'
  scene-bottom-dark: '#16171a'
  scene-floor-dark: '#1d1e22'
  glass-card: 'rgba(255, 255, 255, 0.55)'
  glass-card-dark: 'rgba(255, 255, 255, 0.05)'
  glass-edge: 'rgba(255, 255, 255, 0.6)'
  glass-edge-dark: 'rgba(255, 255, 255, 0.1)'
  ink: '#171717'
  ink-strong: '#262626'
  ink-body: '#404040'
  ink-muted: '#525252'
  ink-dark: '#f5f5f5'
  ink-strong-dark: '#e5e5e5'
  ink-body-dark: '#d4d4d4'
  focus-indigo: '#6366f1'
typography:
  label:
    fontFamily: 'ui-sans-serif, system-ui, sans-serif'
    fontSize: '11px'
    fontWeight: 600
    letterSpacing: '0.1em'
  body:
    fontFamily: 'ui-sans-serif, system-ui, sans-serif'
    fontSize: '13px'
    fontWeight: 400
  mono:
    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace'
    fontSize: '12px'
    fontWeight: 400
rounded:
  stage: '40px'
  panel: '24px'
  count: '14px'
  pill: '999px'
components:
  panel:
    backgroundColor: '{colors.glass-card}'
    rounded: '{rounded.panel}'
    padding: '16px'
    width: '276px'
  stage:
    backgroundColor: '{colors.stage-well}'
    rounded: '{rounded.stage}'
---

# Design System: Aqua Vessel

## Overview

셸(상단 바·목록)은 저장소 루트 `DESIGN.md` 가 정하고, 이 문서는 이 실험 한 화면만 다룹니다.
앞선 실험들과 같은 "제품 촬영 스튜디오" 를 이어받습니다. 무채색 배경지 위에서 채도는 물과 빛이
스스로 가져옵니다. 여기서 화면의 유일한 색은 물의 청록과 조명 프리셋의 햇빛 색입니다.

본체(`aqua-vessel.html`)는 단독으로도 열리는 HTML 한 장이라, 패널·안내·실패 화면의 스타일도 그 안에
CSS 변수로 들어 있습니다. 패널 생김새는 Citrus Jelly 와 같습니다.

## Colors

- **배경지·무대**: 셸의 Studio Floor 와 Stage Well 을 그대로 씁니다. 장면 배경(`scene-*`)은 위아래
  그라디언트이고, 조명 프리셋이 60% 세기로 살짝 물들입니다(아침은 차게, 노을은 따뜻하게).
  바닥은 멀어질수록 같은 배경으로 녹습니다.
- **물**: 색을 칠하지 않습니다. 지난 길이만큼 빨강이 먼저 빠지는 흡수(Beer–Lambert)로 청록이
  남고, 방 밝기에 비례하는 산란이 더해집니다. 그래서 얕은 곳은 맑고 깊은 곳은 짙습니다.
- **수족관**: 그리지 않습니다. 물 덩어리의 옆면·윗면이 곧 공기와 물의 경계입니다.
- **Ink**: 패널 글자는 셸의 Ink 계열. 작은 글자는 대비를 위해 `ink-muted` 아래로 내리지 않습니다.
- **Focus Indigo**: 키보드 포커스 링 전용.

### Named Rules

**The Water Is The Color Rule.** 패널·버튼·배경은 무채색입니다. 조명 칩의 작은 점만 예외로, 고를
햇빛의 색을 미리 보여 줍니다.

## Typography

시스템 산세리프와 모노스페이스만 씁니다(웹폰트 없음 — 외부 요청 0 이라는 제약과도 맞습니다).
섹션 라벨은 11px 600 대문자 0.1em, 상태 수치와 슬라이더 값은 모노스페이스 `tabular-nums` 입니다.
슬라이더 이름은 한국어가 앞, 영문 원어가 작은 보조 표기로 뒤에 옵니다("점성 Viscosity").
조명 이름은 영문 그대로 두고, 좁으면 두 줄로 접힙니다.

## Layout

- **무대**: 40px 둥근 모서리의 움푹한 접시. 높이는 `min(78vh, 720px)`, 최소 480px.
- **패널**: 무대 안 오른쪽 위에 276px 유리 패널. 위에서부터 다음 순서로 놓입니다.
  1. 상태 3칸
  2. 조명 세그먼트
  3. 슬라이더 3개
  4. 버튼 2개(일시정지·초기화)

  640px 이하에서는 아래쪽 전체 폭 시트가 되고, 접힌 채로 시작합니다.
- **안내**: 무대 아래 가운데 알약 하나. 좁은 화면에서는 숨깁니다.

## Elevation & Depth

패널은 셸의 Glass lift 그림자와 블러를 씁니다. 3D 장면의 그림자는 따로 그림자 지도를 쓰지 않고,
바닥에서 해 쪽으로 광선을 쏘아 계산합니다.
- **물 그림자**: 물을 지난 길이만큼 청록으로 옅어지고, 그 속에서 커스틱이 일렁입니다.
- **물방울 그림자**: 테두리가 어둡고 가운데는 렌즈처럼 밝습니다.

## Motion

움직임은 전부 물리에서 나옵니다(장식용 애니메이션 없음). 손대지 않으면 물은 잔잔합니다.
조명·테마를 바꾸면 0.6초쯤에 걸쳐 넘어갑니다. 일시정지 중에는 시점만 돌릴 수 있습니다.
