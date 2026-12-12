import Link from 'next/link'
import QuoteBuilder from './QuoteBuilder'
import StickyCta from './StickyCta'

/*
 * 메인 페이지 본문 (2026-12-13 리디자인).
 *
 * 글로벌 보안 기업형 브랜드 페이지로 바꿨습니다 — 큰 영문 헤드라인, 섹션별
 * 영문 번호 라벨, 어두운 배경 위 청록 포인트. dmns.co.kr(국내 서비스 소개형)과
 * 겹치지 않도록 "AI 인프라 + AI 보안 플랫폼" 한 메시지를 앞세웁니다.
 * 시안: Claude 디자인 "LunarFlux AI 메인 페이지 리디자인".
 *
 * 수치는 모두 사이트에 이미 있는 실제 값입니다(aidc specs, Guard 사양).
 * 새 숫자를 지어내지 마세요. 움직임은 globals.css 의 lf-* 클래스이고,
 * 모션 최소화 설정에서는 모두 멈춥니다. 본문은 서버 컴포넌트이고, 견적 계산기(QuoteBuilder)와
 * 하단 고정 상담 바(StickyCta)만 클라이언트 컴포넌트입니다.
 *
 * 구매 전환 장치(2026-12-13): 무료 체험·무료 AI 인프라 상담 제안, 간편 견적, 도입 절차·FAQ,
 * 하단 고정 상담 바. 무료 체험 기간·응답 시간 같은 약속은 확인된 것만 씁니다.
 */

const MONO = 'font-mono text-meta tracking-[0.14em] text-accent'
const SECTION_H2 =
  'mt-4 break-keep text-[clamp(1.875rem,3.6vw,2.625rem)] font-black leading-[1.1] tracking-[-0.035em]'

const HOSTING_PLANS = [
  { tag: 'INFERENCE', name: 'GPU 가상서버 추론형', desc: '사내 챗봇·문서 검색 등 LLM을 서비스로 띄울 때', popular: true },
  { tag: 'TRAINING', name: 'GPU 가상서버 학습형', desc: '모델 파인튜닝·실험·연구용', popular: false },
  { tag: 'CUSTOM', name: 'GPU 가상서버 커스텀', desc: 'GPU·vCPU·메모리를 직접 정하고 싶을 때', popular: false },
]

const MARQUEE = [
  'AIDC COLOCATION',
  'GPU VIRTUAL SERVER',
  'NEXT-GEN FIREWALL',
  'AI SOC 24/7',
  'LLM SECURITY AUDIT',
  'DEEPFAKE DETECTION',
  'ZERO TRUST',
  'CLOUD SECURITY',
]

const STATS = [
  { value: '40', unit: 'kW', label: '랙당 최대 전력 · AIDC 코로케이션' },
  { value: '51,977', unit: '', label: 'IDS 시그니처 · Lunarflux Guard' },
  { value: '24/7', unit: '', label: 'AI 자율 보안 관제' },
  { value: '0', unit: '', label: '외부 전송 · 온프레미스 AI 분석' },
]

const COLO_POINTS = [
  { title: '랙당 20~40kW', desc: '고밀도 GPU 상면 임대' },
  { title: 'GPU 전용 냉각', desc: '냉·온 통로 컨테인먼트' },
  { title: 'A/B 이중화 전력', desc: 'PDU · UPS 상시 대기' },
  { title: '10G / 40G', desc: '고대역폭 업링크 확장' },
]

type Pillar = { title: string; desc: string; href: string; icon: 'shield' | 'cloud' | 'chip' | 'clock' }
const PILLARS: Pillar[] = [
  { title: '네트워크 보안', desc: '차세대 방화벽 · 제로트러스트 · AI 이상탐지', href: '/services/network-security/', icon: 'shield' },
  { title: '클라우드 보안', desc: '멀티 클라우드 설정 점검과 워크로드 보호', href: '/services/cloud-posture/', icon: 'cloud' },
  { title: 'AI · 데이터 보안', desc: 'LLM 보안 감사 · 딥페이크 탐지', href: '/services/llm-security-audit/', icon: 'chip' },
  { title: '보안 운영', desc: '24시간 AI 보안 관제 · 자율 관제 에이전트', href: '/services/ai-security/', icon: 'clock' },
]

const FEED = [
  { org: 'US · Cloud Provider', score: '71 · Scanner' },
  { org: 'US · Broadband ISP', score: '68 · RCE·LFI' },
  { org: 'CN · Regional ISP', score: '65 · 봇 의심' },
]

const STEPS = [
  { n: '01', title: '무료 상담 신청', desc: '문의 페이지나 간편 견적으로 용도와 원하는 구성을 남겨 주세요.' },
  { n: '02', title: '담당자 연락', desc: '접수 후 담당자가 연락드려 용도·사양을 함께 확인하고 견적을 안내합니다.' },
  { n: '03', title: '구성 · 무료 체험', desc: 'GPU 가상서버와 AI 환경을 구성해 드립니다. 원하시면 무료 체험으로 먼저 써보세요.' },
  { n: '04', title: '계약 · 운영', desc: '확정 후 월 단위로 이용하고, 24시간 관제 속에서 운영합니다.' },
]

const FAQ = [
  {
    q: '무료 체험은 어떻게 신청하나요?',
    a: 'GPU 가상서버 신청서에서 사용 기간을 ‘무료 체험’으로 선택하거나, 간편 견적에서 ‘무료 체험’을 고르면 됩니다. 체험 기간과 사양은 담당자가 확인 후 안내해 드립니다.',
  },
  {
    q: '신청하면 언제 연락이 오나요?',
    a: '접수된 신청은 담당자가 확인하는 대로 이메일이나 전화로 연락드립니다. 영업일 기준 1일 이내 연락을 원칙으로 합니다.',
  },
  {
    q: '약정 기간이 있나요?',
    a: '월 단위로 이용할 수 있습니다. 장기 이용 시 약정·할인 조건은 상담에서 협의합니다.',
  },
  {
    q: '쓰다가 사양을 바꿀 수 있나요?',
    a: '네. 사용량이 늘면 GPU·vCPU·메모리·스토리지를 상향하거나 서버를 추가할 수 있습니다.',
  },
  {
    q: '데이터는 어떻게 보관되나요?',
    a: '고객 데이터는 계약한 서버 안에만 보관되며, 고객 동의 없이 외부로 옮기지 않습니다. 해지 시에는 데이터 반환·삭제 절차를 안내해 드립니다.',
  },
  {
    q: '장애가 나면 어떻게 하나요?',
    a: 'AI 데이터센터와 서버는 24시간 관제됩니다. 이상이 감지되면 담당 엔지니어가 확인하고 고객께 상황을 알려 드립니다.',
  },
]

const FAQ_LD = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
}

const OFFERS = [
  {
    title: 'GPU 가상서버 무료 체험',
    desc: '원하는 AI 환경이 구성된 GPU 가상서버를 먼저 써보고 결정하세요.',
    cta: '무료 체험 신청',
    href: '/services/ai-hosting/?term=무료 체험#order',
  },
  {
    title: '무료 AI 인프라 상담',
    desc: 'GPU 사양·코로케이션·보안 구성까지, 용도에 맞는 설계를 전문가가 함께 잡아 드립니다.',
    cta: '무료 상담 신청',
    href: '/contact/',
  },
]

function PillarIcon({ kind }: { kind: Pillar['icon'] }) {
  const common = {
    width: 36,
    height: 36,
    viewBox: '0 0 24 24',
    fill: 'none',
    strokeWidth: 1.6,
    'aria-hidden': true,
    className: kind === 'cloud' || kind === 'clock' ? 'stroke-accent-2' : 'stroke-accent',
  } as const
  if (kind === 'shield') return <svg {...common}><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /></svg>
  if (kind === 'cloud') return <svg {...common}><path d="M7 18a5 5 0 010-10 6 6 0 0111.5 1.5A4 4 0 0118 18z" /></svg>
  if (kind === 'chip')
    return (
      <svg {...common}>
        <rect x="5" y="5" width="14" height="14" rx="2" />
        <path d="M9 1v4M15 1v4M9 19v4M15 19v4M1 9h4M1 15h4M19 9h4M19 15h4" />
      </svg>
    )
  return <svg {...common}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 3" /></svg>
}

/*
 * AIDC 3D 랙 장면. CSS 3D(perspective + preserve-3d)로 랙 3대를 상자로 세우고,
 * 장면 전체가 천천히 좌우로 돕니다. 왼쪽은 일반 랙(3~4kW), 가운데·오른쪽은
 * 고전력 GPU 랙 — 본문 "일반 랙(3~4kW)으로는 감당할 수 없는…" 과 같은 대비입니다.
 * 표기 수치는 aidc specs(랙당 20~40kW)의 범위 안에서만 씁니다.
 */
const RACK_W = 124
const RACK_H = 320
const RACK_D = 76

type RackKind = 'std' | 'gpu' | 'gpu-hot'
const RACKS: { x: number; kind: RackKind; label: string }[] = [
  { x: -172, kind: 'std', label: '일반 랙 · 4kW' },
  { x: 0, kind: 'gpu-hot', label: 'GPU · 40kW' },
  { x: 172, kind: 'gpu', label: 'GPU · 20kW' },
]

function RackFront({ kind }: { kind: RackKind }) {
  const hot = kind === 'gpu-hot'
  if (kind === 'std') {
    return (
      <>
        {Array.from({ length: 14 }, (_, i) => (
          <div key={i} className="flex h-[14px] shrink-0 items-center gap-1 rounded-[2px] bg-[#101c2e] px-1.5">
            <span
              className="lf-led h-1 w-1 rounded-full bg-accent-2/70"
              style={{ animationDelay: `${(i * 0.37) % 1.6}s` }}
            />
            <span className="h-px flex-1 bg-white/8" />
          </div>
        ))}
      </>
    )
  }
  return (
    <>
      {Array.from({ length: 5 }, (_, i) => (
        <div
          key={i}
          className={`flex h-[50px] shrink-0 flex-col justify-between rounded-[3px] border p-1.5 ${
            hot ? 'border-accent/40 bg-[#0d2a2a]' : 'border-accent-2/25 bg-[#0e2236]'
          }`}
        >
          <div className="flex items-center gap-1">
            <span
              className={`lf-led h-1.5 w-1.5 rounded-full ${hot ? 'bg-accent shadow-[0_0_6px_#2dd4bf]' : 'bg-accent-2'}`}
              style={{ animationDelay: `${(i * 0.53) % 1.6}s` }}
            />
            <span className="lf-led h-1.5 w-1.5 rounded-full bg-accent/60" style={{ animationDelay: `${(i * 0.29 + 0.4) % 1.6}s` }} />
            <span className="ml-auto flex gap-[2px]">
              {Array.from({ length: 6 }, (_, k) => (
                <span key={k} className="h-3 w-[2px] bg-white/10" />
              ))}
            </span>
          </div>
          <div className="h-1 overflow-hidden rounded-full bg-white/6">
            <div
              className={`lf-meter h-full rounded-full ${hot ? 'bg-accent' : 'bg-accent-2/80'}`}
              style={{ animationDelay: `${i * 0.45}s` }}
            />
          </div>
        </div>
      ))}
    </>
  )
}

function Rack({ x, kind, label }: { x: number; kind: RackKind; label: string }) {
  const hot = kind === 'gpu-hot'
  const edge = hot ? 'border-accent/60' : kind === 'gpu' ? 'border-accent-2/35' : 'border-white/15'
  return (
    <div
      className="absolute left-1/2 top-1/2 [transform-style:preserve-3d]"
      style={{
        width: RACK_W,
        height: RACK_H,
        marginLeft: -RACK_W / 2,
        marginTop: -RACK_H / 2,
        transform: `translateX(${x}px)`,
      }}
    >
      {/* 앞면 */}
      <div
        className={`absolute inset-0 flex flex-col gap-[5px] overflow-hidden rounded-[6px] border bg-[#0a1322] p-2 ${edge} ${
          hot ? 'shadow-[0_0_40px_rgba(45,212,191,.35)]' : ''
        }`}
        style={{ transform: `translateZ(${RACK_D / 2}px)` }}
      >
        <RackFront kind={kind} />
        <div
          className={`lf-beam pointer-events-none absolute inset-x-0 top-0 h-8 ${
            hot
              ? 'bg-[linear-gradient(180deg,transparent,rgba(45,212,191,.45),transparent)]'
              : 'bg-[linear-gradient(180deg,transparent,rgba(96,165,250,.22),transparent)]'
          }`}
          style={{ animationDelay: `${(x + 172) / 172}s` }}
        />
      </div>
      {/* 옆면 */}
      <div
        className="absolute top-0 rounded-[4px] border border-white/10 bg-[linear-gradient(90deg,#0c1628,#060b15)]"
        style={{ width: RACK_D, height: RACK_H, left: (RACK_W - RACK_D) / 2, transform: `rotateY(90deg) translateZ(${RACK_W / 2}px)` }}
      />
      <div
        className="absolute top-0 rounded-[4px] border border-white/10 bg-[#070d18]"
        style={{ width: RACK_D, height: RACK_H, left: (RACK_W - RACK_D) / 2, transform: `rotateY(-90deg) translateZ(${RACK_W / 2}px)` }}
      />
      {/* 윗면 */}
      <div
        className={`absolute left-0 rounded-[4px] border ${hot ? 'border-accent/50 bg-[#123a35]' : 'border-white/12 bg-[#13203a]'}`}
        style={{ width: RACK_W, height: RACK_D, top: (RACK_H - RACK_D) / 2, transform: `rotateX(90deg) translateZ(${RACK_H / 2}px)` }}
      />
      {/* 이름표 */}
      <p
        className={`absolute inset-x-0 m-0 text-center font-mono text-[11px] tracking-[0.08em] ${hot ? 'text-accent' : 'text-fg-subtle'}`}
        style={{ top: -26, transform: `translateZ(${RACK_D / 2}px)` }}
      >
        {label}
      </p>
      {/* 바닥에서 올라오는 냉기 */}
      {kind !== 'std' &&
        [0.18, 0.5, 0.82].map((p, i) => (
          <span
            key={p}
            className="lf-air absolute h-16 w-[2px] rounded-full bg-[linear-gradient(0deg,transparent,rgba(96,165,250,.8))]"
            style={{
              left: `${p * 100}%`,
              bottom: 0,
              transform: `translateZ(${RACK_D / 2 + 26}px)`,
              animationDelay: `${i * 1.1 + (x > 0 ? 0.5 : 0)}s`,
            }}
          />
        ))}
    </div>
  )
}

function RackVisual() {
  return (
    <div
      aria-hidden="true"
      className="relative h-[460px] min-w-0 flex-[1_1_480px] overflow-hidden rounded-3xl border border-line bg-[radial-gradient(ellipse_70%_55%_at_50%_70%,rgba(45,212,191,.14),transparent_70%),#0a101c] transition-[border-color] duration-300 hover:border-accent"
    >
      <p className="absolute left-7 top-6 z-10 m-0 font-mono text-[12px] tracking-[0.12em] text-accent">
        RACK POWER · 40kW · ONLINE
      </p>
      <p className="absolute bottom-6 right-7 z-10 m-0 flex items-center gap-3 font-mono text-[11px] tracking-[0.1em] text-fg-subtle">
        <span className="flex items-center gap-1.5">
          <span className="lf-led h-1.5 w-1.5 rounded-full bg-accent" /> A/B PDU
        </span>
        <span className="flex items-center gap-1.5">
          <span className="lf-led h-1.5 w-1.5 rounded-full bg-accent-2" style={{ animationDelay: '.8s' }} /> UPS
        </span>
        <span>24/7</span>
      </p>

      {/* 3D 장면. 좁은 화면에서는 통째로 줄입니다. */}
      {/* 랙 뒤에서 숨쉬듯 밝아지는 조명. 3D 장면 밖에 두어야 원근이 깨지지 않습니다. */}
      <div className="lf-glow pointer-events-none absolute left-1/2 top-[58%] h-[260px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/15 blur-3xl" />
      {/* perspective 는 회전하는 요소의 바로 부모에 있어야 합니다. */}
      <div className="absolute inset-0 origin-center scale-[.64] [perspective:1100px] sm:scale-[.9] xl:scale-100">
        <div className="lf-sway absolute inset-0 [transform-style:preserve-3d]" style={{ top: 30 }}>
          {/* 바닥 격자 */}
          <div
            className="absolute left-1/2 top-1/2 h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/2 bg-[linear-gradient(rgba(45,212,191,.14)_1px,transparent_1px),linear-gradient(90deg,rgba(45,212,191,.14)_1px,transparent_1px)] bg-[size:36px_36px] [mask-image:radial-gradient(ellipse_at_center,#000_35%,transparent_70%)]"
            style={{ transform: `translateY(${RACK_H / 2}px) rotateX(90deg)` }}
          />
          {RACKS.map((r) => (
            <Rack key={r.label} {...r} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default function HomeLanding() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[760px] overflow-hidden lg:min-h-[820px]">
        {/* 배경 사진: AI 보안 관제센터(soc.png 를 1920/960 으로 변환, 생성 도구 표시 잘라냄).
            AI 생성 이미지라 화면 속 글자가 깨져 있어 어둡게 톤을 입히고 왼쪽을 덮습니다.
            첫 화면 이미지라 lazy 를 쓰지 않고 우선 로딩합니다. */}
        <img
          src="/soc-center-1920.jpg"
          srcSet="/soc-center-960.jpg 960w, /soc-center-1920.jpg 1920w"
          sizes="100vw"
          alt=""
          fetchPriority="high"
          decoding="async"
          className="lf-zoom absolute inset-0 h-full w-full object-cover object-[72%_50%] [filter:saturate(.75)_brightness(.78)]"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,7,13,.6)_0%,rgba(5,7,13,.85)_60%,#05070d_100%)] md:bg-[linear-gradient(90deg,#05070d_0%,rgba(5,7,13,.92)_32%,rgba(5,7,13,.5)_62%,rgba(5,7,13,.25)_100%)]" />
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,7,13,.5)_0%,transparent_22%,transparent_75%,#05070d_100%)]" />
        <div aria-hidden="true" className="absolute inset-0 bg-accent/[.08] mix-blend-color" />
        <div aria-hidden="true" className="lf-scan absolute inset-x-0 top-0 h-[90px] bg-[linear-gradient(180deg,transparent,rgba(45,212,191,.10),transparent)]" />
        <div className="absolute bottom-10 right-6 hidden items-center gap-2.5 rounded-full border border-accent/40 bg-canvas/70 px-[18px] py-2.5 font-mono text-[12px] tracking-[0.1em] text-fg md:flex lg:right-16">
          <span className="lf-node h-2 w-2 rounded-full bg-accent shadow-[0_0_10px_#2dd4bf]" aria-hidden="true" />
          SOC · LIVE MONITORING
        </div>
        <div className="container-page relative pb-28 pt-32 lg:pt-36">
          <p className="lf-rise m-0 inline-flex items-center gap-2.5 rounded-full border border-accent/35 px-4 py-2 font-mono text-[13px] tracking-[0.14em] text-accent">
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            AI INFRASTRUCTURE &amp; SECURITY
          </p>
          {/* 영문 슬로건 + 한글 검색어. 슬로건만 두면 h1 에 주력 검색어가 없어집니다. */}
          <h1 className="lf-rise mt-7 max-w-[820px] font-black tracking-[-0.045em] [animation-delay:.1s]">
            <span className="block text-[clamp(2.25rem,5.2vw,3.75rem)] leading-[1.02]">
              Securing
              <br />
              the AI Era.
            </span>
            <span className="mt-6 block break-keep text-[clamp(1.0625rem,1.7vw,1.375rem)] font-bold tracking-[-0.02em] text-fg-muted">
              AI 코로케이션 · AI 보안 전문 기업
            </span>
          </h1>
          <p className="lf-rise mt-6 max-w-[600px] break-keep text-[clamp(1rem,1.4vw,1.125rem)] leading-[1.6] text-fg-muted [animation-delay:.2s]">
            GPU 서버가 머무는 AI 데이터센터부터, AI가 지키는 보안 관제까지. LunarFlux AI는 AI 인프라와 AI 보안을 한
            플랫폼으로 운영합니다.
          </p>
          <div className="lf-rise mt-11 flex flex-wrap gap-3.5 [animation-delay:.3s]">
            <Link
              href="/services/aidc/"
              className="rounded-full bg-accent px-7 py-[18px] text-[15px] font-bold text-canvas transition-colors hover:bg-accent-2"
            >
              AI 코로케이션 알아보기 →
            </Link>
            <a
              href="#platform"
              className="rounded-full border border-white/25 px-7 py-[18px] text-[15px] font-semibold text-fg transition-colors hover:border-accent hover:text-accent"
            >
              AI 보안 플랫폼
            </a>
          </div>
          {/* 무료 혜택 제안 */}
          <div className="lf-rise mt-7 flex max-w-[620px] flex-wrap items-center gap-x-3 gap-y-2 rounded-2xl border border-accent/30 bg-canvas/60 px-4 py-3 text-[14px] backdrop-blur-sm [animation-delay:.4s]">
            <span className="rounded-full bg-accent px-2.5 py-0.5 font-mono text-[11px] font-bold tracking-[0.1em] text-canvas">FREE</span>
            <Link href="/services/ai-hosting/?term=무료 체험#order" className="font-bold text-fg underline-offset-4 hover:text-accent hover:underline">
              GPU 가상서버 무료 체험
            </Link>
            <span className="hidden text-fg-subtle sm:inline" aria-hidden="true">·</span>
            <Link href="/contact/" className="font-bold text-fg underline-offset-4 hover:text-accent hover:underline">
              무료 AI 인프라 상담
            </Link>
            <a href="#quote" className="ml-auto text-accent hover:text-accent-2">간편 견적 →</a>
          </div>        </div>
      </section>

      {/* MARQUEE — 같은 목록을 두 번 이어 붙여 -50% 이동이 끊김 없이 이어집니다. */}
      <div aria-hidden="true" className="overflow-hidden border-y border-line bg-elev">
        <div className="lf-marquee flex w-max gap-16 whitespace-nowrap py-[22px] font-mono text-[14px] tracking-[0.12em] text-fg-subtle">
          {[...MARQUEE, ...MARQUEE].map((word, i) => (
            <span key={i} className="flex gap-16">
              <span>{word}</span>
              <span className="text-accent">◆</span>
            </span>
          ))}
        </div>
      </div>

      {/* STATS */}
      <section aria-label="주요 수치" className="container-page py-24">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-line lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="bg-canvas px-5 py-7 sm:px-7 sm:py-9">
              <p className="m-0 text-[clamp(2rem,5vw,3rem)] font-extrabold leading-none tracking-[-0.04em]">
                {s.value}
                {s.unit && <span className="text-[24px] text-accent">{s.unit}</span>}
              </p>
              <p className="mt-3 break-keep text-[14px] text-fg-muted">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 01 AIDC */}
      <section id="colo" className="container-page flex flex-wrap items-center gap-16 pb-32 pt-6">
        <div className="min-w-0 flex-[1_1_480px]">
          <p className={MONO}>01 — AI INFRASTRUCTURE</p>
          <h2 className={SECTION_H2}>AIDC 코로케이션</h2>
          <p className="mt-6 break-keep text-[clamp(1rem,1.3vw,1.0625rem)] leading-[1.7] text-fg-muted">
            보유한 GPU 서버를 AI 전용 데이터센터에 입주시키세요. 일반 랙(3~4kW)으로는 감당할 수 없는 고밀도 GPU 장비를
            위한 고전력 상면과 전용 냉각을 제공합니다.
          </p>
          <ul className="mt-9 grid list-none grid-cols-2 gap-x-6 gap-y-[18px] p-0">
            {COLO_POINTS.map((p) => (
              <li key={p.title} className="border-t border-white/12 pt-3.5">
                <b className="block text-[15px]">{p.title}</b>
                <span className="text-[14px] text-fg-muted">{p.desc}</span>
              </li>
            ))}
          </ul>
          <Link href="/services/aidc/" className="mt-10 inline-block text-[15px] font-bold text-accent hover:text-accent-2">
            AIDC 코로케이션 자세히 보기 →
          </Link>
        </div>
        <RackVisual />
      </section>

      {/* 02 GPU 가상서버 — 코로케이션(장비 입주) 바로 다음에, 장비 없이 쓰는 신청형 상품으로 잇습니다.
          요금은 견적제라 숫자를 두지 않습니다(lib/servicesData 의 ai-hosting 과 같은 내용). */}
      <section id="hosting" className="container-page pb-32">
        <div className="relative overflow-hidden rounded-3xl border border-line bg-[radial-gradient(ellipse_60%_80%_at_100%_0%,rgba(96,165,250,.14),transparent_60%),#0a101c] px-7 py-12 sm:px-12 sm:py-14">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-[640px]">
              <p className={MONO}>02 — GPU VIRTUAL SERVER</p>
              <h2 className={SECTION_H2}>
                장비 없이,
                <br />
                신청만으로 GPU 가상서버
              </h2>
              <p className="mt-5 break-keep text-[clamp(1rem,1.3vw,1.0625rem)] leading-[1.7] text-fg-muted">
                GPU 장비를 사거나 입주시킬 필요가 없습니다. GPU가 할당된 가상서버를 신청하면 GPU 드라이버와 AI 실행
                환경까지 구성해 접속 정보를 이메일로 보내드립니다.
              </p>
            </div>
            <Link
              href="/services/ai-hosting/#order"
              className="rounded-full bg-accent px-6 py-4 text-[15px] font-bold text-canvas transition-colors hover:bg-accent-2"
            >
              GPU 가상서버 신청하기 →
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
            {HOSTING_PLANS.map((p) => (
              <Link
                key={p.tag}
                href="/services/ai-hosting/"
                className={`block rounded-2xl border p-6 text-fg transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-accent ${
                  p.popular ? 'border-accent/60 bg-accent/[.06]' : 'border-line bg-canvas/60'
                }`}
              >
                <p className={`m-0 font-mono text-[12px] tracking-[0.12em] ${p.popular ? 'text-accent' : 'text-fg-subtle'}`}>
                  {p.tag}
                </p>
                <h3 className="mt-2 text-[19px] font-extrabold">{p.name}</h3>
                <p className="mt-2 break-keep text-[14px] leading-[1.6] text-fg-muted">{p.desc}</p>
                <p className="mt-4 text-[14px] font-bold text-accent-2">맞춤 견적</p>
              </Link>
            ))}
          </div>

          <ol className="mt-8 flex list-none flex-wrap items-center gap-x-3 gap-y-2 p-0 font-mono text-[12px] tracking-[0.08em] text-fg-subtle">
            {['신청', '확인 · 견적', 'GPU 가상서버 · AI 환경 구성', '접속 정보 이메일 발송'].map((step, i, arr) => (
              <li key={step} className="flex items-center gap-3">
                <span>
                  <span className="text-accent">0{i + 1}</span> {step}
                </span>
                {i < arr.length - 1 && <span aria-hidden="true">→</span>}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 간편 견적 — 가격 없이 구성만 고르고, 그 구성이 채워진 신청서로 보냅니다. */}
      <section id="quote" className="container-page scroll-mt-24 pb-32">
        <p className={MONO}>QUICK QUOTE</p>
        <h2 className={SECTION_H2}>30초 만에 GPU 가상서버 구성하기</h2>
        <p className="mt-4 max-w-[640px] break-keep text-[15px] leading-[1.7] text-fg-muted">
          용도와 GPU를 고르면 그 구성 그대로 신청서가 채워집니다. 확인 후 맞춤 견적을 보내드리고, 무료 체험으로 먼저
          써보실 수도 있습니다.
        </p>
        <div className="mt-10">
          <QuoteBuilder />
        </div>
      </section>

      {/* 03 PLATFORM */}
      <section id="platform" className="border-t border-line bg-elev">
        <div className="container-page py-32">
          <p className={MONO}>03 — AI SECURITY PLATFORM</p>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className={`${SECTION_H2} max-w-[720px]`}>
              네트워크부터 LLM까지,
              <br />
              하나의 AI 보안 플랫폼
            </h2>
            <p className="m-0 max-w-[400px] break-keep text-[15px] leading-[1.7] text-fg-muted">
              네 개의 보안 축을 AI가 연결해 탐지·분석·차단을 자동으로 이어갑니다.
            </p>
          </div>
          <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((p) => (
              <Link
                key={p.title}
                href={p.href}
                className="block rounded-[20px] lg:min-h-[260px] border border-line p-8 text-fg transition-[transform,border-color,background-color] duration-300 hover:-translate-y-1.5 hover:border-accent hover:bg-surface"
              >
                <PillarIcon kind={p.icon} />
                <h3 className="mt-7 text-[19px] font-extrabold">{p.title}</h3>
                <p className="mt-3 break-keep text-[14px] leading-[1.65] text-fg-muted">{p.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 03 GUARD */}
      <section id="guard" className="container-page flex flex-wrap items-center gap-16 py-32">
        <div className="min-w-0 flex-[1_1_520px] rounded-3xl border border-line bg-elev p-7 font-mono text-[13px]">
          <div className="flex justify-between gap-4 border-b border-line pb-4 text-fg-subtle">
            <span>LUNARFLUX GUARD · THREAT FEED</span>
            <span className="text-accent">● LIVE</span>
          </div>
          {FEED.map((f) => (
            <div key={f.org} className="flex flex-wrap justify-between gap-3 border-b border-white/6 py-4">
              <span>{f.org}</span>
              <span className="text-warn">{f.score}</span>
              <span className="text-danger">BLOCKED</span>
            </div>
          ))}
          <div className="flex flex-wrap justify-between gap-3 pt-4 text-fg-muted">
            <span>WAF 105 규칙 · 21 카테고리</span>
            <span>외부 전송 0</span>
          </div>
        </div>
        <div className="min-w-0 flex-[1_1_420px]">
          <p className={MONO}>04 — FLAGSHIP</p>
          <h2 className={SECTION_H2}>Lunarflux Guard</h2>
          <p className="mt-6 break-keep text-[clamp(1rem,1.3vw,1.0625rem)] leading-[1.7] text-fg-muted">
            차세대 방화벽과 웹 방화벽, 로컬 AI를 한 대에 융합한 자체 개발 어플라이언스. 에이전트 설치 없이 L2 투명
            인라인으로 배치하고, 위협 브리핑은 온프레미스 sLLM이 만듭니다.
          </p>
          <Link
            href="/services/lunarflux-guard/"
            className="mt-9 inline-block text-[15px] font-bold text-accent hover:text-accent-2"
          >
            제품 자세히 보기 →
          </Link>
        </div>
      </section>

      {/* SERVER OPS */}
      <section aria-label="서버 운영" className="container-page pb-32">
        <div className="flex flex-wrap items-center gap-5 rounded-[20px] border border-line px-9 py-8">
          <p className="m-0 font-mono text-meta tracking-[0.14em] text-fg-subtle">SERVER OPERATIONS</p>
          <p className="m-0 flex-[1_1_400px] break-keep text-[15px] text-fg-muted">
            서버 임대 · 위탁운영 · 서버/DB 이중화 · 장애 복구 및 이전까지 함께 운영합니다.
          </p>
          <Link href="/services/managed-service/" className="font-bold text-accent hover:text-accent-2">
            서버 운영 살펴보기 →
          </Link>
        </div>
      </section>

      {/* 도입 절차 + FAQ. 답변은 일반 정책 문구입니다 — 약정·응답 시간·데이터 정책이
          바뀌면 여기와 FAQ_LD 를 함께 고치세요. */}
      <section id="faq" aria-labelledby="faq-title" className="border-t border-line bg-elev">
        <div className="container-page py-32">
          <p className={MONO}>HOW IT WORKS</p>
          <h2 id="faq-title" className={SECTION_H2}>
            신청부터 사용까지, 이렇게 진행됩니다
          </h2>
          <ol className="mt-12 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s) => (
              <li key={s.n} className="relative rounded-2xl border border-line bg-canvas/60 p-6">
                <span className="font-mono text-[13px] font-bold tracking-[0.1em] text-accent">{s.n}</span>
                <h3 className="mt-3 text-[18px] font-extrabold">{s.title}</h3>
                <p className="mt-2 break-keep text-[14px] leading-[1.6] text-fg-muted">{s.desc}</p>
              </li>
            ))}
          </ol>

          <div className="mt-20 grid gap-10 lg:grid-cols-[1fr_1.6fr]">
            <div>
              <p className={MONO}>FAQ</p>
              <h3 className="mt-4 break-keep text-[clamp(1.5rem,2.6vw,2rem)] font-black leading-[1.2] tracking-[-0.03em]">
                자주 묻는 질문
              </h3>
              <p className="mt-4 break-keep text-[15px] leading-[1.7] text-fg-muted">
                여기 없는 질문은 무료 상담에서 바로 답해 드립니다.
              </p>
              <Link href="/contact/" className="mt-6 inline-block font-bold text-accent hover:text-accent-2">
                질문하기 →
              </Link>
            </div>
            <div className="divide-y divide-line border-y border-line">
              {FAQ.map((f) => (
                <details key={f.q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[16px] font-bold text-fg [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span aria-hidden="true" className="text-[20px] font-normal text-accent transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 break-keep pr-8 text-[15px] leading-[1.7] text-fg-muted">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_LD) }} />
      </section>

      {/* CTA — 무료 혜택 두 가지를 카드로 */}
      <section id="cta" className="border-t border-line bg-[radial-gradient(ellipse_60%_80%_at_50%_100%,rgba(45,212,191,.18),transparent_70%)]">
        <div className="container-page max-w-[1000px] py-36 text-center">
          <h2 className="break-keep text-[clamp(2.125rem,4.5vw,3.25rem)] font-black leading-[1.05] tracking-[-0.04em]">
            AI 인프라와 보안,
            <br />
            한 팀에 맡기세요.
          </h2>
          <p className="mx-auto mt-6 max-w-[560px] break-keep text-[17px] leading-[1.6] text-fg-muted">
            부담 없이 먼저 써보고, 전문가와 함께 결정하세요.
          </p>
          <div className="mt-12 grid gap-4 text-left sm:grid-cols-2">
            {OFFERS.map((o) => (
              <Link
                key={o.title}
                href={o.href}
                className="group block rounded-3xl border border-accent/35 bg-canvas/70 p-7 transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-accent"
              >
                <span className="rounded-full bg-accent px-2.5 py-0.5 font-mono text-[11px] font-bold tracking-[0.1em] text-canvas">FREE</span>
                <h3 className="mt-4 text-[22px] font-extrabold text-fg">{o.title}</h3>
                <p className="mt-2 break-keep text-[15px] leading-[1.6] text-fg-muted">{o.desc}</p>
                <span className="mt-5 inline-block font-bold text-accent group-hover:text-accent-2">{o.cta} →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <StickyCta />    </>
  )
}
