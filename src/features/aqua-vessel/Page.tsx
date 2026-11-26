import { useEffect, useRef, useState } from 'react';
import { useTheme } from '../../app/theme-context';
import { ghostPill, glassCard, sectionLabel } from '../../app/ui';
import { useSeo } from '../../app/useSeo';
import vesselHtml from './aqua-vessel.html?raw';
import { meta } from './meta';

/* ── 스펙 키워드 ───────────────────────────────────────────────────────── */

type Keyword = string | { code: string };

/* 구현 사실을 키워드로 줄인 것. 새 주장은 넣지 않습니다. 수치는 aqua-vessel.html 에서 잰 값입니다. */
const KEYWORDS: { group: string; items: Keyword[] }[] = [
  {
    group: 'Rendering',
    items: ['WebGPU', 'WGSL', '렌더 패스 6 + compute', 'MSAA 4×', 'rgba16float', '커스틱 512×315'],
  },
  {
    group: 'Water',
    items: ['유리·공기·물 광선 추적', '굴절 · 전반사', 'Beer–Lambert 흡수', 'GGX 광택', 'Fresnel 림'],
  },
  {
    group: 'Physics',
    items: ['수면 241×141 파동 · 300Hz', '표면장력 ∇⁴ · 점성', '물방울 240Hz', '2·3차 변형 모드', '총부피 보존'],
  },
  {
    group: 'Stack',
    items: [{ code: 'aqua-vessel.html' }, 'HTML 한 장 · 88KB', '외부 요청 0', '새 의존성 0', 'React 19 · iframe'],
  },
];

function Chip({ item }: { item: Keyword }) {
  const code = typeof item !== 'string';
  const text = code ? item.code : item;
  return (
    <span
      className={`rounded-full border border-black/10 bg-white/40 px-2.5 py-1 text-[12px] leading-none text-neutral-700 dark:border-white/10 dark:bg-white/[0.06] dark:text-neutral-300 ${
        code ? 'font-mono' : ''
      }`}
    >
      {text}
    </span>
  );
}

function SpecKeywords() {
  return (
    <section className={glassCard}>
      <header className="mb-4">
        <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">Spec</h2>
      </header>
      <dl className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
        {KEYWORDS.map(({ group, items }) => (
          <div key={group} className="flex flex-col gap-2">
            <dt className={sectionLabel}>{group}</dt>
            <dd className="flex flex-wrap gap-1.5">
              {items.map((item) => (
                <Chip key={typeof item === 'string' ? item : item.code} item={item} />
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/* ── 무대 ─────────────────────────────────────────────────────────────────── */

const THEME_MESSAGE = 'aqua-vessel:theme';

/*
 * 본체는 그 자체로 완결된 HTML 한 장(aqua-vessel.html)이고, 여기서는 iframe 으로 품기만 합니다.
 * 처음 테마는 srcDoc 에 박아 넣어 깜빡임을 막고, 그 뒤 바뀌는 테마는 postMessage 로 알립니다 —
 * srcDoc 을 바꾸면 iframe 이 새로 떠서 시뮬레이션이 처음부터 다시 시작되기 때문입니다.
 */
function VesselStage() {
  const { theme } = useTheme();
  const frame = useRef<HTMLIFrameElement>(null);
  const [srcDoc] = useState(() => vesselHtml.replace('data-theme="auto"', `data-theme="${theme}"`));

  useEffect(() => {
    frame.current?.contentWindow?.postMessage({ type: THEME_MESSAGE, theme }, '*');
  }, [theme]);

  const openStandalone = () => {
    const url = URL.createObjectURL(new Blob([vesselHtml], { type: 'text/html' }));
    window.open(`${url}#theme=${theme}`, '_blank', 'noopener');
    // 새 탭이 문서를 읽어 갈 시간을 두고 해제합니다
    setTimeout(() => URL.revokeObjectURL(url), 60_000);
  };

  return (
    <section className="flex flex-col gap-3">
      <div className="h-[min(78vh,720px)] min-h-[480px] overflow-hidden rounded-[40px] border border-white/50 bg-[#dcdcde] shadow-[inset_0_2px_10px_rgba(0,0,0,0.08),0_1px_0_rgba(255,255,255,0.6)] transition-colors dark:border-white/5 dark:bg-[#1d1d21] dark:shadow-[inset_0_2px_10px_rgba(0,0,0,0.5)]">
        <iframe
          ref={frame}
          title="Aqua Vessel — WebGPU 유리 수족관 물놀이"
          srcDoc={srcDoc}
          onLoad={() => frame.current?.contentWindow?.postMessage({ type: THEME_MESSAGE, theme }, '*')}
          className="block h-full w-full border-0"
        />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 px-2">
        <p className="text-xs text-neutral-600 dark:text-neutral-400">
          WebGPU 가 필요합니다 — Chrome·Edge 113 이상, Safari 26 이상. 처음 열 때 셰이더 준비에 몇 초 걸릴 수
          있고, 무대 위에서 휠은 확대·축소입니다.
        </p>
        <button type="button" onClick={openStandalone} className={ghostPill}>
          새 창에서 크게 보기
        </button>
      </div>
    </section>
  );
}

/* ── 쇼케이스 ─────────────────────────────────────────────────────────────── */

export default function Page() {
  useSeo({ title: `${meta.title} — UI Lab`, description: meta.description, path: 'aqua-vessel/' });

  return (
    <main className="flex flex-col gap-8">
      <header className="flex flex-wrap items-baseline gap-3">
        <h1 className="text-2xl font-semibold text-neutral-800 dark:text-neutral-100">{meta.title}</h1>
        <span aria-hidden="true" className="w-px self-stretch bg-neutral-400/40 dark:bg-neutral-600/60" />
        <p className="flex flex-wrap items-baseline gap-x-2 text-xs text-neutral-500 dark:text-neutral-400">
          <span>
            생성{' '}
            <time dateTime={meta.createdAt} className="font-mono">
              {meta.createdAt}
            </time>
          </span>
          {meta.updatedAt !== meta.createdAt && (
            <span>
              · 수정{' '}
              <time dateTime={meta.updatedAt} className="font-mono">
                {meta.updatedAt}
              </time>
            </span>
          )}
        </p>
      </header>

      <VesselStage />

      <SpecKeywords />
    </main>
  );
}
