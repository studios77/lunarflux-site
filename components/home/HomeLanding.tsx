import Link from 'next/link'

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
 * 모션 최소화 설정에서는 모두 멈춥니다. 서버 컴포넌트라 JS 가 없습니다.
 */

const MONO = 'font-mono text-meta tracking-[0.14em] text-accent'
const SECTION_H2 =
  'mt-4 break-keep text-[clamp(2.25rem,4.5vw,3.25rem)] font-black leading-[1.1] tracking-[-0.035em]'

const MARQUEE = [
  'AIDC COLOCATION',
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

function HeroOrbit() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 800 800"
      className="pointer-events-none absolute -right-32 top-4 hidden h-[860px] w-[860px] lg:block"
    >
      <g className="lf-orbit">
        <circle cx="400" cy="400" r="330" fill="none" stroke="rgba(52,211,153,.22)" />
        <circle cx="400" cy="70" r="6" fill="#34d399" />
        <circle cx="730" cy="400" r="4" fill="#22d3ee" />
      </g>
      <g className="lf-orbit2">
        <circle cx="400" cy="400" r="240" fill="none" stroke="rgba(34,211,238,.25)" strokeDasharray="2 8" />
        <circle cx="160" cy="400" r="5" fill="#22d3ee" />
        <circle cx="400" cy="640" r="5" fill="#34d399" />
      </g>
      <circle cx="400" cy="400" r="150" fill="none" stroke="rgba(255,255,255,.12)" />
      <path
        className="lf-flow"
        d="M400 250 C520 300 560 420 400 550 C260 470 250 320 400 250Z"
        fill="none"
        stroke="#34d399"
        strokeWidth="1.5"
      />
      <circle className="lf-node" cx="400" cy="250" r="7" fill="#34d399" />
      <circle className="lf-node" cx="530" cy="430" r="6" fill="#22d3ee" style={{ animationDelay: '.8s' }} />
      <circle className="lf-node" cx="300" cy="420" r="6" fill="#34d399" style={{ animationDelay: '1.6s' }} />
      <text
        x="400"
        y="408"
        textAnchor="middle"
        fill="#e8eef7"
        fontFamily="JetBrains Mono, monospace"
        fontSize="15"
        letterSpacing="3"
      >
        AI · SECURE · COMPUTE
      </text>
    </svg>
  )
}

function RackVisual() {
  const racks = [
    ['#13243a', '#13243a', '#0f766e', '#13243a', '#0f766e', '#13243a', '#13243a'],
    ['#0f766e', '#0f766e', '#34d399', '#0f766e', '#0f766e'],
    ['#1e3a5f', '#0f766e', '#1e3a5f', '#0f766e'],
  ]
  return (
    <div className="relative flex h-[460px] min-w-0 flex-[1_1_480px] items-end gap-4 overflow-hidden rounded-3xl border border-line bg-elev p-8 transition-[transform,border-color] duration-300 hover:-translate-y-1.5 hover:border-accent">
      <div
        aria-hidden="true"
        className="lf-scan absolute inset-x-0 top-0 h-[60px] bg-[linear-gradient(180deg,transparent,rgba(52,211,153,.25),transparent)]"
      />
      <p className="absolute left-8 top-6 m-0 font-mono text-[12px] tracking-[0.12em] text-accent">
        RACK POWER · 40kW · ONLINE
      </p>
      {racks.map((units, i) => (
        <div
          key={i}
          aria-hidden="true"
          className={`flex h-[92%] flex-1 flex-col gap-1.5 rounded-lg border p-2.5 ${i === 1 ? 'border-accent/50' : 'border-white/15'}`}
        >
          {units.map((c, j) => (
            <div key={j} className="rounded-[3px]" style={{ background: c, height: i === 0 ? 22 : 40 }} />
          ))}
        </div>
      ))}
    </div>
  )
}

export default function HomeLanding() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[760px] overflow-hidden lg:min-h-[820px]">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(rgba(52,211,153,.06)_1px,transparent_1px),linear-gradient(90deg,rgba(52,211,153,.06)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_70%_60%_at_70%_40%,#000_30%,transparent_75%)]"
        />
        <HeroOrbit />
        <div className="container-page relative pb-28 pt-32 lg:pt-36">
          <p className="lf-rise m-0 inline-flex items-center gap-2.5 rounded-full border border-accent/35 px-4 py-2 font-mono text-[13px] tracking-[0.14em] text-accent">
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            AI INFRASTRUCTURE &amp; SECURITY
          </p>
          {/* 영문 슬로건 + 한글 검색어. 슬로건만 두면 h1 에 주력 검색어가 없어집니다. */}
          <h1 className="lf-rise mt-7 max-w-[820px] font-black tracking-[-0.045em] [animation-delay:.1s]">
            <span className="block text-[clamp(3rem,8vw,5.5rem)] leading-[1.02]">
              Securing
              <br />
              the AI Era.
            </span>
            <span className="mt-6 block break-keep text-[clamp(1.25rem,2.4vw,1.75rem)] font-bold tracking-[-0.02em] text-fg-muted">
              AI 코로케이션 · AI 보안 전문 기업
            </span>
          </h1>
          <p className="lf-rise mt-6 max-w-[600px] break-keep text-[clamp(1.0625rem,1.6vw,1.3125rem)] leading-[1.6] text-fg-muted [animation-delay:.2s]">
            GPU 서버가 머무는 AI 데이터센터부터, AI가 지키는 보안 관제까지. LunarFlux AI는 AI 인프라와 AI 보안을 한
            플랫폼으로 운영합니다.
          </p>
          <div className="lf-rise mt-11 flex flex-wrap gap-3.5 [animation-delay:.3s]">
            <Link
              href="/services/aidc/"
              className="rounded-full bg-accent px-7 py-[18px] text-[16px] font-bold text-canvas transition-colors hover:bg-accent-2"
            >
              AI 코로케이션 알아보기 →
            </Link>
            <a
              href="#platform"
              className="rounded-full border border-white/25 px-7 py-[18px] text-[16px] font-semibold text-fg transition-colors hover:border-accent hover:text-accent"
            >
              AI 보안 플랫폼
            </a>
          </div>
        </div>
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
              <p className="m-0 text-[clamp(2.25rem,6vw,3.5rem)] font-extrabold leading-none tracking-[-0.04em]">
                {s.value}
                {s.unit && <span className="text-[28px] text-accent">{s.unit}</span>}
              </p>
              <p className="mt-3 break-keep text-[15px] text-fg-muted">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 01 AIDC */}
      <section id="colo" className="container-page flex flex-wrap items-center gap-16 pb-32 pt-6">
        <div className="min-w-0 flex-[1_1_480px]">
          <p className={MONO}>01 — AI INFRASTRUCTURE</p>
          <h2 className={SECTION_H2}>AIDC 코로케이션</h2>
          <p className="mt-6 break-keep text-[clamp(1.0625rem,1.5vw,1.1875rem)] leading-[1.7] text-fg-muted">
            보유한 GPU 서버를 AI 전용 데이터센터에 입주시키세요. 일반 랙(3~4kW)으로는 감당할 수 없는 고밀도 GPU 장비를
            위한 고전력 상면과 전용 냉각을 제공합니다.
          </p>
          <ul className="mt-9 grid list-none grid-cols-2 gap-x-6 gap-y-[18px] p-0">
            {COLO_POINTS.map((p) => (
              <li key={p.title} className="border-t border-white/12 pt-3.5">
                <b className="block text-[17px]">{p.title}</b>
                <span className="text-[15px] text-fg-muted">{p.desc}</span>
              </li>
            ))}
          </ul>
          <Link href="/services/aidc/" className="mt-10 inline-block text-[16px] font-bold text-accent hover:text-accent-2">
            AIDC 코로케이션 자세히 보기 →
          </Link>
        </div>
        <RackVisual />
      </section>

      {/* 02 PLATFORM */}
      <section id="platform" className="border-t border-line bg-elev">
        <div className="container-page py-32">
          <p className={MONO}>02 — AI SECURITY PLATFORM</p>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className={`${SECTION_H2} max-w-[720px]`}>
              네트워크부터 LLM까지,
              <br />
              하나의 AI 보안 플랫폼
            </h2>
            <p className="m-0 max-w-[400px] break-keep text-[17px] leading-[1.7] text-fg-muted">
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
                <h3 className="mt-7 text-[22px] font-extrabold">{p.title}</h3>
                <p className="mt-3 break-keep text-[15px] leading-[1.65] text-fg-muted">{p.desc}</p>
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
          <p className={MONO}>03 — FLAGSHIP</p>
          <h2 className={SECTION_H2}>Lunarflux Guard</h2>
          <p className="mt-6 break-keep text-[clamp(1.0625rem,1.5vw,1.1875rem)] leading-[1.7] text-fg-muted">
            차세대 방화벽과 웹 방화벽, 로컬 AI를 한 대에 융합한 자체 개발 어플라이언스. 에이전트 설치 없이 L2 투명
            인라인으로 배치하고, 위협 브리핑은 온프레미스 sLLM이 만듭니다.
          </p>
          <Link
            href="/services/lunarflux-guard/"
            className="mt-9 inline-block text-[16px] font-bold text-accent hover:text-accent-2"
          >
            제품 자세히 보기 →
          </Link>
        </div>
      </section>

      {/* SERVER OPS */}
      <section aria-label="서버 운영" className="container-page pb-32">
        <div className="flex flex-wrap items-center gap-5 rounded-[20px] border border-line px-9 py-8">
          <p className="m-0 font-mono text-meta tracking-[0.14em] text-fg-subtle">SERVER OPERATIONS</p>
          <p className="m-0 flex-[1_1_400px] break-keep text-[17px] text-fg-muted">
            서버 임대 · 위탁운영 · 서버/DB 이중화 · 장애 복구 및 이전까지 함께 운영합니다.
          </p>
          <Link href="/services/managed-service/" className="font-bold text-accent hover:text-accent-2">
            서버 운영 살펴보기 →
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-line bg-[radial-gradient(ellipse_60%_80%_at_50%_100%,rgba(52,211,153,.18),transparent_70%)]">
        <div className="container-page max-w-[1000px] py-36 text-center">
          <h2 className="break-keep text-[clamp(2.5rem,5.5vw,4rem)] font-black leading-[1.05] tracking-[-0.04em]">
            AI 인프라와 보안,
            <br />
            한 팀에 맡기세요.
          </h2>
          <p className="mx-auto mt-6 max-w-[560px] break-keep text-[19px] leading-[1.6] text-fg-muted">
            GPU 상면 견적부터 보안 진단까지, 전문가가 직접 답합니다.
          </p>
          <div className="mt-11 flex flex-wrap justify-center gap-3.5">
            <Link
              href="/contact/"
              className="rounded-full bg-accent px-8 py-5 text-[17px] font-bold text-canvas transition-colors hover:bg-accent-2"
            >
              무료 상담 신청
            </Link>
            <a
              href="#platform"
              className="rounded-full border border-white/25 px-8 py-5 text-[17px] font-semibold text-fg transition-colors hover:border-accent hover:text-accent"
            >
              플랫폼 살펴보기
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
