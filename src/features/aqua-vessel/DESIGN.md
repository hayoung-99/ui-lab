---
name: Aqua Vessel
description: 화면을 꽉 채운 버킷 단면 속 물을 유리 패널 하나로 조절하는 실시간 2D 유체 무대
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
앞선 실험들과 같은 "제품 촬영 스튜디오" 를 이어받되, 이번에는 물건을 접시 위에 올리는 대신
**버킷을 반으로 잘라 그 단면이 화면을 꽉 채웁니다.** 무채색 버킷 벽과 뒷벽 위에서 채도는 물과 빛이
스스로 가져옵니다.

본체(`aqua-vessel.html`)는 단독으로도 열리는 HTML 한 장이라, 패널·안내·실패 화면의 스타일도 그 안에
CSS 변수로 들어 있습니다. 패널 생김새는 Citrus Jelly 와 같습니다.

## Colors

- **버킷**: 잘린 벽 단면은 셸의 Floor 색에 가까운 평평한 무광 회색이고, 안쪽 모서리에 가는 어두운 선이
  있습니다. 안쪽 뒷벽(`wall`)은 위가 밝고 아래가 어두우며, 0.1 단위(3cm)마다 가로 눈금과 작은 눈금이
  있어 물이 굴절시키는 것이 보입니다. 버킷 밖은 셸의 배경 그라디언트입니다.
- **물**: 색을 칠하지 않습니다. 수면에서 내려간 깊이만큼 빨강이 먼저 빠지는 흡수(Beer–Lambert)로
  청록 → 남청이 되고, 방 밝기에 비례하는 산란이 더해집니다. 수면 바로 아래에는 햇빛 띠가 있습니다.
- **수면·가장자리**: Fresnel 로 하늘·조명이 비치고, 가장자리에 밝은 림이 있습니다. 빠른 물은 거품처럼
  하얗게 됩니다.
- **조명 3종**: 해 방향·색·배경 물듦이 바뀝니다. 아침은 왼쪽 위에서 차게, 노을은 오른쪽 낮게 주황으로,
  스튜디오는 위에서 중성으로.
- **Ink**: 패널 글자는 셸의 Ink 계열. 작은 글자는 대비를 위해 `ink-muted` 아래로 내리지 않습니다.
- **Focus Indigo**: 키보드 포커스 링 전용.

### Named Rules

**The Water Is The Color Rule.** 버킷·패널·배경은 무채색입니다. 조명 칩의 작은 점만 예외로, 고를
햇빛의 색을 미리 보여 줍니다.

**The Cut Face Rule.** 단면의 속은 평평한 절단면입니다. 굽은 면은 자유 표면(수면·물방울 가장자리)뿐이라,
속에서는 법선을 눕혀 굴절과 광택이 가장자리에만 모이게 합니다.

## Typography

시스템 산세리프와 모노스페이스만 씁니다(웹폰트 없음 — 외부 요청 0 이라는 제약과도 맞습니다).
섹션 라벨은 11px 600 대문자 0.1em, 상태 수치와 슬라이더 값은 모노스페이스 `tabular-nums` 입니다.
슬라이더 이름은 한국어가 앞, 영문 원어가 작은 보조 표기로 뒤에 옵니다("점성 Viscosity").

## Layout

- **무대**: 셸 안에서는 40px 둥근 모서리의 접시(`min(78vh, 720px)`, 최소 480px). 그 안을 버킷 단면이
  꽉 채웁니다 — 양옆 벽이 화면 가장자리까지 오고, 바닥 벽 아래로 배경이 조금 보입니다. 아래가 조금 좁은
  사다리꼴입니다.
- **패널**: 무대 안 오른쪽 위에 276px 유리 패널. 위에서부터 상태 3칸 → 조명 세그먼트 → 슬라이더 3개 →
  버튼 2개. 640px 이하에서는 아래쪽 전체 폭 시트가 되고, 접힌 채로 시작합니다.
- **안내**: 무대 아래 가운데 알약 하나. 좁은 화면에서는 숨깁니다.

## Elevation & Depth

패널은 셸의 Glass lift 그림자와 블러를 씁니다. 장면 안에는 2D 라 그림자가 따로 없고, 버킷 바닥 벽 아래에
옅은 그늘만 둡니다. 깊이감은 물의 흡수 색과 뒷벽의 위아래 밝기 차로 냅니다.

## Motion

움직임은 전부 유체 풀이에서 나옵니다(장식용 애니메이션 없음). 손대지 않으면 수면이 잔잔히 떨릴 뿐입니다.
조명·테마를 바꾸면 0.6초쯤에 걸쳐 넘어갑니다. 일시정지 중에는 잡을 수 없습니다.
