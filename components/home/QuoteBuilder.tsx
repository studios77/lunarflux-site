'use client'

import { useState } from 'react'

/*
 * 메인 "간편 견적" — GPU 가상서버 구성을 고르면 그 구성이 채워진 신청서로 보냅니다.
 * 가격은 보여주지 않습니다(견적제). 금액·할인을 여기서 지어내지 마세요.
 * 넘기는 값의 이름은 components/AiHostingOrder.tsx 의 presetFromQuery 와 맞춰야 합니다.
 */

const USES = [
  { id: 'inference', label: 'LLM 서비스 운영', sub: '추론형', env: 'LLM 추론 서빙 환경' },
  { id: 'training', label: '모델 학습·파인튜닝', sub: '학습형', env: 'AI 개발·학습 환경' },
  { id: 'dedicated', label: '직접 구성', sub: '커스텀', env: 'OS만 설치 (직접 구성)' },
] as const
const COUNTS = ['1장', '2장', '4장', '8장 이상', '잘 모르겠음'] as const
const MEMS = ['24GB 이상', '48GB 이상', '80GB 이상', '잘 모르겠음'] as const
const TERMS = ['무료 체험', '1개월', '3개월', '6개월', '12개월'] as const

type Use = (typeof USES)[number]['id']

function Chips<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string
  options: readonly T[]
  value: T
  onChange: (v: T) => void
}) {
  return (
    <fieldset className="mx-0 border-0 p-0">
      <legend className="mb-3 p-0 text-[14px] font-bold text-fg">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button
            key={o}
            type="button"
            aria-pressed={value === o}
            onClick={() => onChange(o)}
            className={`rounded-full border px-4 py-2 text-[14px] transition-colors ${
              value === o
                ? 'border-accent bg-accent/15 font-bold text-accent'
                : 'border-line text-fg-muted hover:border-line-strong hover:text-fg'
            }`}
          >
            {o}
          </button>
        ))}
      </div>
    </fieldset>
  )
}

export default function QuoteBuilder() {
  const [use, setUse] = useState<Use>('inference')
  const [count, setCount] = useState<(typeof COUNTS)[number]>('1장')
  const [mem, setMem] = useState<(typeof MEMS)[number]>('잘 모르겠음')
  const [term, setTerm] = useState<(typeof TERMS)[number]>('무료 체험')

  const u = USES.find((x) => x.id === use)!
  const gpu = `GPU ${count} · GPU 메모리 ${mem}`
  const href = (t: string) =>
    `/services/ai-hosting/?${new URLSearchParams({ plan: use, env: u.env, term: t, gpu }).toString()}#order`

  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
      <div className="space-y-7 rounded-3xl border border-line bg-elev p-7 sm:p-9">
        <fieldset className="mx-0 border-0 p-0">
          <legend className="mb-3 p-0 text-[14px] font-bold text-fg">어디에 쓰시나요?</legend>
          <div className="grid gap-2 sm:grid-cols-3">
            {USES.map((x) => (
              <button
                key={x.id}
                type="button"
                aria-pressed={use === x.id}
                onClick={() => setUse(x.id)}
                className={`rounded-2xl border p-4 text-left transition-colors ${
                  use === x.id ? 'border-accent bg-accent/10' : 'border-line hover:border-line-strong'
                }`}
              >
                <span className={`block text-[15px] font-bold ${use === x.id ? 'text-accent' : 'text-fg'}`}>{x.label}</span>
                <span className="mt-1 block font-mono text-[12px] tracking-[0.08em] text-fg-subtle">{x.sub}</span>
              </button>
            ))}
          </div>
        </fieldset>
        <Chips label="GPU 수량" options={COUNTS} value={count} onChange={setCount} />
        <Chips label="필요한 GPU 메모리" options={MEMS} value={mem} onChange={setMem} />
        <Chips label="사용 기간" options={TERMS} value={term} onChange={setTerm} />
      </div>

      <div className="flex flex-col rounded-3xl border border-accent/40 bg-[radial-gradient(ellipse_80%_60%_at_100%_0%,rgba(45,212,191,.16),transparent_70%),#0a101c] p-7 sm:p-9">
        <p className="m-0 font-mono text-[12px] tracking-[0.14em] text-accent">YOUR CONFIGURATION</p>
        <h3 className="mt-3 text-[22px] font-extrabold">GPU 가상서버 {u.sub}</h3>
        <dl className="mt-6 space-y-3 text-[14px]">
          {[
            ['AI 환경', u.env],
            ['GPU', `${count} · 메모리 ${mem}`],
            ['사용 기간', term],
            ['요금', '구성 확인 후 맞춤 견적'],
          ].map(([k, v]) => (
            <div key={k} className="flex justify-between gap-4 border-b border-line pb-3">
              <dt className="text-fg-subtle">{k}</dt>
              <dd className="m-0 text-right font-semibold text-fg">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-5 break-keep text-[13px] leading-[1.6] text-fg-subtle">
          잘 모르는 항목은 &lsquo;잘 모르겠음&rsquo;으로 두세요. 무료 AI 인프라 상담에서 용도에 맞는 사양을 함께 정해 드립니다.
        </p>
        <div className="mt-auto flex flex-col gap-2.5 pt-7">
          <a
            href={href(term)}
            className="rounded-full bg-accent px-6 py-4 text-center text-[15px] font-bold text-canvas transition-colors hover:bg-accent-2"
          >
            이 구성으로 견적 받기 →
          </a>
          {term !== '무료 체험' && (
            <a
              href={href('무료 체험')}
              className="rounded-full border border-white/25 px-6 py-3.5 text-center text-[14px] font-semibold text-fg transition-colors hover:border-accent hover:text-accent"
            >
              이 구성으로 무료 체험 신청
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
