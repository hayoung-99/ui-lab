import type { FeatureMeta } from '../types';

export const meta: FeatureMeta = {
  title: 'Aqua Vessel',
  summary: '보이지 않는 수족관에 갇힌 물을 떠서 들고 흔들다 떨어뜨리는 WebGPU 물놀이',
  description:
    '외부 자산 없이 HTML 한 장에 담은 네이티브 WebGPU·WGSL 렌더러로 보이지 않는 상자에 갇힌 직육면체 물 덩어리를 광선 추적(굴절·전반사·깊이별 청록 흡수·산란·Fresnel)하고 바닥에 커스틱을 비추며, GPU compute 파동 시뮬레이션과 자바스크립트 물방울 물리로 누른 시간만큼 커지는 물 뜨기·공중에서 출렁이며 매달리기·떨어져 튀고 물결을 내며 다시 합쳐지기·젓기를 만드는 인터랙티브 3D 실험.',
  keywords: ['WebGPU', 'WGSL', 'Compute Shader', 'Water', 'Caustics', 'Ray Tracing', 'Interactive 3D'],
  programmingLanguage: ['JavaScript', 'WGSL', 'TypeScript'],
  createdAt: '2026-11-26',
  updatedAt: '2026-11-26',
};
