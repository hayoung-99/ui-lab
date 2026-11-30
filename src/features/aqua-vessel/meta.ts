import type { FeatureMeta } from '../types';

export const meta: FeatureMeta = {
  title: 'Aqua Vessel',
  summary: '물이 담긴 상자의 단면. 물을 잡아 끌어 놓고, 저어서 넘실거리게 하는 WebGPU 입자 유체',
  description:
    '외부 자산 없이 HTML 한 장에 담은 네이티브 WebGPU 실험. 화면 전체가 물이 담긴 상자의 단면이고, 물은 GPU compute 2D FLIP 입자 유체(입자 약 5만 개, MAC 격자 압력 풀이)로 움직입니다. 물을 눌러 잡고 끌어 놓으면 떨어져 첨벙이고, 물속을 좌우로 끌면 넘실거립니다. 수면은 밀도장에서 찾아 굴절·깊이별 흡수·커스틱·Fresnel·광택·거품으로 그립니다.',
  keywords: ['WebGPU', 'WGSL', 'Compute Shader', 'FLIP', 'Fluid Simulation', 'Water', 'Interactive 2D'],
  programmingLanguage: ['JavaScript', 'WGSL', 'TypeScript'],
  createdAt: '2026-11-26',
  updatedAt: '2026-11-30',
};
