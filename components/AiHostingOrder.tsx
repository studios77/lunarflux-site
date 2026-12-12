'use client'

import { useEffect, useState } from 'react'

/*
 * GPU 가상서버 요금제 + 신청서 (1단계). (주소는 /services/ai-hosting/ 그대로)
 *
 * 신청은 기존 문의 경로(/api/contact, Cloudflare Pages Function)로 보냅니다.
 * 함수가 받는 필드는 name·company·service·email·message 뿐이라, 연락처·요금제·
 * AI 환경 같은 신청 항목은 message 본문에 정리해 넣습니다. 다음 단계에서 주문
 * 저장(D1)·자동 구성·결제를 붙일 때는 전용 엔드포인트로 옮기세요.
 *
 * 요금은 사양이 확정되기 전까지 '맞춤 견적' 입니다. 숫자를 지어내지 마세요.
 * 인프라 제품명(가상화 플랫폼 등)도 노출하지 않습니다.
 */

type PlanId = 'inference' | 'training' | 'dedicated'

const PLANS: { id: PlanId; tag: string; name: string; desc: string; points: string[]; popular?: boolean }[] = [
  {
    id: 'inference',
    tag: 'INFERENCE',
    name: 'GPU 가상서버 추론형',
    desc: '사내 챗봇·문서 검색 등 LLM을 서비스로 띄울 때',
    points: ['GPU 할당 가상서버', 'LLM 추론 서빙 환경 사전 구성', 'API 엔드포인트로 바로 호출'],
    popular: true,
  },
  {
    id: 'training',
    tag: 'TRAINING',
    name: 'GPU 가상서버 학습형',
    desc: '모델 파인튜닝·실험·연구용',
    points: ['GPU 할당 가상서버 · 대용량 메모리', 'AI 개발·학습 환경 사전 구성', '데이터셋용 스토리지 확장 협의'],
  },
  {
    id: 'dedicated',
    tag: 'CUSTOM',
    name: 'GPU 가상서버 커스텀',
    desc: 'GPU·vCPU·메모리를 직접 정하고 싶을 때',
    points: ['GPU·vCPU·메모리·스토리지 자유 구성', 'OS만 설치 또는 원하는 환경 요청', '관리자 권한 전체 제공'],
  },
]
const ENVS = ['LLM 추론 서빙 환경', 'AI 개발·학습 환경', 'OS만 설치 (직접 구성)'] as const
// '무료 체험'은 메인의 무료 체험 제안·견적 계산기에서 ?term=무료 체험 으로 넘어옵니다.
// 체험 기간·사양은 담당자가 확인 후 안내합니다 — 기간을 여기서 약속하지 마세요.
const TERMS = ['무료 체험', '1개월', '3개월', '6개월', '12개월', '상담 후 결정'] as const

const STEPS = [
  { n: '01', title: '신청', desc: '요금제·AI 환경을 골라 신청서 제출' },
  { n: '02', title: '확인', desc: '담당자가 사양·기간을 확인하고 견적 안내' },
  { n: '03', title: '구성', desc: 'GPU 가상서버를 만들고 선택한 AI 환경을 구성' },
  { n: '04', title: '전달', desc: '접속 정보를 이메일로 보내드립니다' },
]

const FIELD =
  'w-full rounded-lg border border-line bg-canvas px-4 py-3 text-fg placeholder:text-fg-subtle outline-none transition-colors focus:border-accent focus:ring-1 focus:ring-accent/60'
const LABEL = 'mb-2 block text-body text-fg-muted'

type Form = {
  name: string
  company: string
  email: string
  phone: string
  plan: PlanId
  env: (typeof ENVS)[number]
  gpu: string
  term: (typeof TERMS)[number]
  message: string
}

const EMPTY: Form = {
  name: '',
  company: '',
  email: '',
  phone: '',
  plan: 'inference',
  env: ENVS[0],
  gpu: '',
  term: TERMS[1],
  message: '',
}

/**
 * 메인 견적 계산기·무료 체험 링크가 넘긴 구성(?plan=&env=&term=&gpu=)으로 신청서를 채웁니다.
 * 정적 내보내기라 useSearchParams 대신 마운트 후 location.search 를 읽습니다.
 * 목록에 없는 값은 무시합니다.
 */
function presetFromQuery(): Partial<Form> {
  const q = new URLSearchParams(window.location.search)
  const out: Partial<Form> = {}
  const plan = q.get('plan')
  if (plan && PLANS.some((p) => p.id === plan)) out.plan = plan as PlanId
  const env = q.get('env')
  if (env && (ENVS as readonly string[]).includes(env)) out.env = env as Form['env']
  else if (out.plan) out.env = out.plan === 'inference' ? ENVS[0] : out.plan === 'training' ? ENVS[1] : ENVS[2]
  const term = q.get('term')
  if (term && (TERMS as readonly string[]).includes(term)) out.term = term as Form['term']
  const gpu = q.get('gpu')
  if (gpu) out.gpu = gpu.slice(0, 200)
  return out
}

export default function AiHostingOrder() {
  const [form, setForm] = useState<Form>(EMPTY)
  const [agree, setAgree] = useState(false)
  const [captcha, setCaptcha] = useState({ a: 0, b: 0 })
  const [answer, setAnswer] = useState('')
  const [busy, setBusy] = useState(false)
  const [status, setStatus] = useState<'idle' | 'success' | 'error' | 'unconfigured'>('idle')

  const newCaptcha = () => {
    setCaptcha({ a: Math.floor(Math.random() * 10) + 1, b: Math.floor(Math.random() * 10) + 1 })
    setAnswer('')
  }
  useEffect(newCaptcha, [])
  useEffect(() => {
    const preset = presetFromQuery()
    if (Object.keys(preset).length) setForm((f) => ({ ...f, ...preset }))
  }, [])

  const set = <K extends keyof Form>(k: K, v: Form[K]) => setForm((f) => ({ ...f, [k]: v }))

  const pickPlan = (id: PlanId) => {
    set('plan', id)
    set('env', id === 'inference' ? ENVS[0] : id === 'training' ? ENVS[1] : ENVS[2])
    document.getElementById('order')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (parseInt(answer, 10) !== captcha.a + captcha.b) {
      alert('자동가입방지(캡챠) 정답이 올바르지 않습니다.')
      newCaptcha()
      return
    }
    setBusy(true)
    setStatus('idle')
    const plan = PLANS.find((p) => p.id === form.plan)!
    const message = [
      '[GPU 가상서버 신청]',
      `요금제: ${plan.name}`,
      `AI 환경: ${form.env}`,
      `희망 사양: ${form.gpu || '(미기재)'}`,
      `사용 기간: ${form.term}`,
      `연락처: ${form.phone || '(미기재)'}`,
      '',
      '요청 사항:',
      form.message || '(없음)',
    ].join('\n')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          company: form.company,
          email: form.email,
          service: 'GPU 가상서버 신청',
          message,
        }),
      })
      if (res.ok) {
        setStatus('success')
        setForm(EMPTY)
        setAgree(false)
        newCaptcha()
        return
      }
      setStatus(res.status === 503 ? 'unconfigured' : 'error')
    } catch (err) {
      console.warn('[AiHostingOrder] 신청 전송 실패', err)
      setStatus('error')
    } finally {
      setBusy(false)
    }
  }

  return (
    <>
      {/* 요금제 */}
      <section className="bg-surface py-20 md:py-28">
        <div className="container-page">
          <h2 className="mb-2 font-mono text-meta uppercase tracking-[0.14em] text-accent">요금제</h2>
          <p className="mb-2 break-keep text-[clamp(1.4rem,3vw,2rem)] font-bold tracking-[-0.02em]">
            용도에 맞는 GPU 가상서버를 고르세요
          </p>
          <p className="mb-10 break-keep text-body text-fg-muted">
            GPU·vCPU·메모리·스토리지와 사용 기간에 따라 맞춤 견적으로 안내합니다. 부가세 별도.
          </p>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {PLANS.map((p) => (
              <div
                key={p.id}
                className={`relative flex flex-col rounded-xl px-6 pb-6 pt-7 ${
                  p.popular
                    ? 'border-[1.5px] border-accent bg-gradient-to-b from-accent/12 to-surface shadow-[0_0_32px_rgba(45,212,191,0.18)]'
                    : 'border border-line bg-surface'
                }`}
              >
                {p.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-accent px-3.5 py-0.5 font-mono text-label font-bold tracking-[0.08em] text-canvas">
                    POPULAR
                  </div>
                )}
                <div className={`mb-2 font-mono text-label tracking-[0.12em] ${p.popular ? 'text-accent' : 'text-fg-subtle'}`}>
                  {p.tag}
                </div>
                <h3 className="mb-1 text-[1.2rem] font-bold text-fg">{p.name}</h3>
                <p className="mb-5 break-keep text-meta text-fg-muted">{p.desc}</p>
                <div className={`mb-5 text-[1.15rem] font-extrabold ${p.popular ? 'text-accent' : 'text-fg'}`}>맞춤 견적</div>
                <ul className="mb-6 flex list-none flex-col gap-2 border-t border-line p-0 pt-4">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex gap-2 break-keep text-meta text-fg-muted">
                      <span className="text-accent" aria-hidden="true">✓</span>
                      {pt}
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => pickPlan(p.id)}
                  className={`mt-auto rounded-lg px-5 py-3 text-body font-semibold transition-colors ${
                    p.popular
                      ? 'bg-accent text-canvas hover:bg-accent-2'
                      : 'border border-line-strong text-fg hover:border-accent hover:text-accent'
                  }`}
                >
                  이 요금제로 신청
                </button>
              </div>
            ))}
          </div>

          {/* 진행 절차 */}
          <ol className="mt-14 grid list-none grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line p-0 lg:grid-cols-4">
            {STEPS.map((s) => (
              <li key={s.n} className="bg-canvas px-5 py-6">
                <div className="font-mono text-label tracking-[0.12em] text-accent">{s.n}</div>
                <div className="mt-2 text-body font-bold text-fg">{s.title}</div>
                <div className="mt-1 break-keep text-meta text-fg-muted">{s.desc}</div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 신청서 */}
      <section id="order" className="scroll-mt-24 py-20 md:py-28">
        <div className="container-page max-w-3xl">
          <h2 className="mb-2 font-mono text-meta uppercase tracking-[0.14em] text-accent">신청서</h2>
          <p className="mb-2 text-[clamp(1.4rem,3vw,2rem)] font-bold tracking-[-0.02em]">GPU 가상서버 신청</p>
          <p className="mb-8 break-keep text-body text-fg-muted">
            신청서를 확인한 뒤 담당자가 사양과 견적을 안내하고, 확정되면 GPU 가상서버를 만들어 접속 정보를 이메일로 보내드립니다.
          </p>

          <form onSubmit={submit} className="flex flex-col gap-5 rounded-xl border border-line bg-surface p-6 sm:p-8">
            <fieldset className="m-0 border-0 p-0">
              <legend className={LABEL}>요금제 *</legend>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {PLANS.map((p) => (
                  <label
                    key={p.id}
                    className={`flex cursor-pointer items-center gap-2 rounded-lg border px-4 py-3 text-body transition-colors ${
                      form.plan === p.id ? 'border-accent bg-accent/10 text-fg' : 'border-line text-fg-muted hover:border-line-strong'
                    }`}
                  >
                    <input
                      type="radio"
                      name="plan"
                      value={p.id}
                      checked={form.plan === p.id}
                      onChange={() => set('plan', p.id)}
                      className="accent-[var(--color-accent)]"
                    />
                    {p.name}
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="ah-env" className={LABEL}>AI 환경 *</label>
                <select id="ah-env" value={form.env} onChange={(e) => set('env', e.target.value as Form['env'])} className={FIELD}>
                  {ENVS.map((v) => (
                    <option key={v}>{v}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="ah-term" className={LABEL}>사용 기간 *</label>
                <select id="ah-term" value={form.term} onChange={(e) => set('term', e.target.value as Form['term'])} className={FIELD}>
                  {TERMS.map((v) => (
                    <option key={v}>{v}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="ah-gpu" className={LABEL}>희망 사양</label>
              <input
                id="ah-gpu"
                value={form.gpu}
                onChange={(e) => set('gpu', e.target.value)}
                className={FIELD}
                placeholder="예: GPU 메모리 24GB 이상 · vCPU 8 · 메모리 64GB · 스토리지 500GB"
                maxLength={200}
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="ah-name" className={LABEL}>이름 / 직급 *</label>
                <input id="ah-name" required value={form.name} onChange={(e) => set('name', e.target.value)} className={FIELD} maxLength={100} />
              </div>
              <div>
                <label htmlFor="ah-company" className={LABEL}>회사명</label>
                <input id="ah-company" value={form.company} onChange={(e) => set('company', e.target.value)} className={FIELD} maxLength={200} />
              </div>
              <div>
                <label htmlFor="ah-email" className={LABEL}>이메일 * (접속 정보 수신)</label>
                <input id="ah-email" type="email" required value={form.email} onChange={(e) => set('email', e.target.value)} className={FIELD} maxLength={254} />
              </div>
              <div>
                <label htmlFor="ah-phone" className={LABEL}>연락처</label>
                <input id="ah-phone" type="tel" value={form.phone} onChange={(e) => set('phone', e.target.value)} className={FIELD} maxLength={40} placeholder="010-0000-0000" />
              </div>
            </div>

            <div>
              <label htmlFor="ah-msg" className={LABEL}>요청 사항</label>
              <textarea
                id="ah-msg"
                rows={4}
                value={form.message}
                onChange={(e) => set('message', e.target.value)}
                className={FIELD}
                maxLength={3000}
                placeholder="사용할 모델, 필요한 스토리지, 원하는 시작일 등을 적어 주세요."
              />
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
              <div className="sm:w-56">
                <label htmlFor="ah-captcha" className={LABEL}>
                  자동가입방지: {captcha.a} + {captcha.b} = ?
                </label>
                <input id="ah-captcha" inputMode="numeric" required value={answer} onChange={(e) => setAnswer(e.target.value)} className={FIELD} />
              </div>
              <label className="flex flex-1 cursor-pointer items-start gap-2 break-keep text-meta text-fg-muted sm:pb-3">
                <input type="checkbox" required checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-1 accent-[var(--color-accent)]" />
                신청 처리와 견적 안내를 위해 이름·회사·이메일·연락처를 수집·이용하는 데 동의합니다. (*)
              </label>
            </div>

            <button
              type="submit"
              disabled={busy}
              className="rounded-lg bg-accent px-6 py-4 text-body font-bold text-canvas transition-colors hover:bg-accent-2 disabled:opacity-60"
            >
              {busy ? '전송 중…' : 'GPU 가상서버 신청하기'}
            </button>

            <div aria-live="polite">
              {status === 'success' && (
                <p className="m-0 rounded-lg border border-accent/40 bg-accent/10 px-4 py-3 text-body text-fg">
                  신청이 접수되었습니다. 확인 후 입력하신 이메일로 견적과 진행 일정을 안내해 드립니다.
                </p>
              )}
              {(status === 'error' || status === 'unconfigured') && (
                <p className="m-0 rounded-lg border border-danger/40 bg-danger/10 px-4 py-3 text-body text-fg">
                  지금은 온라인 신청을 받을 수 없습니다. contact@lunarflux.ai 로 신청 내용을 보내 주세요.
                </p>
              )}
            </div>
          </form>
        </div>
      </section>
    </>
  )
}
