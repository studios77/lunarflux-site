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
 * 히어로 3D 구체 (Claude 디자인 시안 "히어로 — 3D 궤도 구체").
 * 경선 6개·위선 5개 고리로 만든 와이어프레임 구가 천천히 돌고, 기울어진 궤도 2개
 * 위를 빛나는 노드가 돕니다. CSS 3D 만 써서 JS 가 없습니다.
 * perspective 는 회전하는 요소(.lf-globe)의 바로 부모에 있어야 합니다.
 */
const MERIDIANS = [0, 30, 60, 90, 120, 150]
const PARALLELS = [
  { z: 0, s: 1, a: 0.5 },
  { z: 95, s: 0.866, a: 0.3 },
  { z: -95, s: 0.866, a: 0.3 },
  { z: 155, s: 0.58, a: 0.2 },
  { z: -155, s: 0.58, a: 0.2 },
]

function HeroOrbit() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute right-[-40px] top-[60px] hidden h-[620px] w-[620px] origin-top-right scale-[.8] [perspective:1400px] lg:block xl:right-0 xl:scale-100"
    >
      {/* 뒤쪽 빛 번짐 */}
      <div className="absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(45,212,191,.22),rgba(96,165,250,.06)_45%,transparent_70%)] blur-[30px]" />

      <div className="lf-globe absolute left-1/2 top-1/2 -ml-[190px] -mt-[190px] h-[380px] w-[380px]">
        {MERIDIANS.map((deg) => (
          <div
            key={deg}
            className="absolute inset-0 rounded-full border"
            style={{
              borderColor: `rgba(45,212,191,${deg % 90 === 0 ? 0.55 : 0.35})`,
              transform: `rotateY(${deg}deg)`,
            }}
          />
        ))}
        {PARALLELS.map((p) => (
          <div
            key={p.z}
            className="absolute inset-0 rounded-full border"
            style={{
              borderColor: `rgba(96,165,250,${p.a})`,
              transform: `rotateX(90deg) translateZ(${p.z}px) scale(${p.s})`,
            }}
          />
        ))}

        {/* 기울어진 궤도 1 */}
        <div className="absolute inset-[-70px] [transform-style:preserve-3d]" style={{ transform: 'rotateX(72deg) rotateY(-12deg)' }}>
          <div className="lf-orbit-a absolute inset-0">
            <div className="absolute inset-0 rounded-full border-[1.5px] border-dashed border-accent/60" />
            <div className="absolute left-1/2 top-[-9px] -ml-[9px] h-[18px] w-[18px] rounded-full bg-accent shadow-[0_0_18px_#2dd4bf,0_0_40px_rgba(45,212,191,.6)]" />
            <div className="absolute bottom-[-6px] left-1/2 -ml-[6px] h-3 w-3 rounded-full bg-accent-2 shadow-[0_0_14px_#60a5fa]" />
          </div>
        </div>

        {/* 기울어진 궤도 2 */}
        <div className="absolute inset-[-130px] [transform-style:preserve-3d]" style={{ transform: 'rotateX(64deg) rotateY(28deg)' }}>
          <div className="lf-orbit-b absolute inset-0">
            <div className="absolute inset-0 rounded-full border border-accent-2/35" />
            <div className="absolute right-[-7px] top-1/2 -mt-[7px] h-3.5 w-3.5 rounded-full bg-accent-2 shadow-[0_0_16px_#60a5fa]" />
            <div className="absolute left-[-5px] top-1/2 -mt-[5px] h-2.5 w-2.5 rounded-full bg-accent shadow-[0_0_12px_#2dd4bf]" />
          </div>
        </div>
      </div>

      {/* 중심 코어 */}
      <div className="lf-core absolute left-1/2 top-1/2 -ml-[60px] -mt-[60px] h-[120px] w-[120px] rounded-full bg-[radial-gradient(circle_at_35%_30%,#e6fffb,#2dd4bf_35%,rgba(45,212,191,.15)_70%,transparent_72%)] shadow-[0_0_80px_rgba(45,212,191,.55)]" />

      <p className="absolute inset-x-0 bottom-[18px] m-0 text-center font-mono text-[13px] tracking-[0.3em] text-fg-muted">
        AI · SECURE · COMPUTE
      </p>
    </div>
  )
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
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(rgba(45,212,191,.06)_1px,transparent_1px),linear-gradient(90deg,rgba(45,212,191,.06)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_70%_60%_at_70%_40%,#000_30%,transparent_75%)]"
        />
        <HeroOrbit />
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

      {/* SOC 사진 섹션 (Claude 디자인 시안 "AI 보안 관제센터 — 사진 섹션").
          사진은 AI 생성 이미지라 화면 속 글자가 깨져 있어, 어둡게 톤을 입히고 왼쪽을
          덮어 글자가 읽히지 않게 둡니다. 생성 도구 표시(✦)는 잘라낸 상태입니다. */}
      <section aria-labelledby="soc-title" className="relative overflow-hidden bg-canvas">
        <img
          src="/soc-center-1920.jpg"
          srcSet="/soc-center-960.jpg 960w, /soc-center-1920.jpg 1920w"
          sizes="100vw"
          alt="LunarFlux AI 보안 관제센터에서 엔지니어가 대형 관제 화면과 모니터로 위협을 감시하는 모습"
          loading="lazy"
          decoding="async"
          className="lf-zoom absolute inset-0 h-full w-full object-cover object-[70%_50%] [filter:saturate(.75)_brightness(.8)]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,7,13,.55)_0%,rgba(5,7,13,.9)_55%,#05070d_100%)] md:bg-[linear-gradient(90deg,#05070d_0%,rgba(5,7,13,.92)_30%,rgba(5,7,13,.45)_60%,rgba(5,7,13,.2)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#05070d_0%,transparent_18%,transparent_78%,#05070d_100%)]" />
        <div className="absolute inset-0 bg-accent/[.08] mix-blend-color" />
        <div aria-hidden="true" className="lf-scan absolute inset-x-0 top-0 h-[90px] bg-[linear-gradient(180deg,transparent,rgba(45,212,191,.10),transparent)]" />

        <div className="container-page relative py-40 md:py-44">
          <div className="max-w-[560px]">
            <p className={MONO}>24/7 AI SECURITY OPERATIONS CENTER</p>
            <h2 id="soc-title" className={SECTION_H2}>
              AI가 먼저 보고,
              <br />
              관제센터가 지킵니다.
            </h2>
            <p className="mt-5 break-keep text-[15px] leading-[1.7] text-[#b4c2d6]">
              AI 데이터센터 바로 옆 관제센터에서 GPU 서버와 고객 네트워크를 24시간 지켜봅니다. AI가 위협을 먼저
              걸러내고, 보안 엔지니어가 판단과 대응을 맡습니다.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {[
                { v: '24/7', l: '무중단 AI 관제', c: 'border-accent/35 text-accent' },
                { v: '51,977', l: 'IDS 시그니처', c: 'border-accent-2/35 text-accent-2' },
                { v: '0', l: '데이터 외부 전송', c: 'border-white/20 text-fg' },
              ].map((s) => (
                <div key={s.l} className={`rounded-[14px] border bg-canvas/60 px-[18px] py-3.5 backdrop-blur-sm ${s.c}`}>
                  <div className="text-[26px] font-black leading-none">{s.v}</div>
                  <div className="mt-1.5 text-[12px] text-fg-muted">{s.l}</div>
                </div>
              ))}
            </div>
            <Link
              href="/services/ai-security/"
              className="mt-8 inline-block text-[15px] font-bold text-accent hover:text-accent-2"
            >
              AI 보안 관제 자세히 보기 →
            </Link>
          </div>
        </div>

        <div className="absolute bottom-10 right-6 hidden items-center gap-2.5 rounded-full border border-accent/40 bg-canvas/70 px-[18px] py-2.5 font-mono text-[12px] tracking-[0.1em] text-fg md:flex lg:right-16">
          <span className="lf-node h-2 w-2 rounded-full bg-accent shadow-[0_0_10px_#2dd4bf]" />
          SOC · LIVE MONITORING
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

      {/* CTA */}
      <section className="border-t border-line bg-[radial-gradient(ellipse_60%_80%_at_50%_100%,rgba(45,212,191,.18),transparent_70%)]">
        <div className="container-page max-w-[1000px] py-36 text-center">
          <h2 className="break-keep text-[clamp(2.125rem,4.5vw,3.25rem)] font-black leading-[1.05] tracking-[-0.04em]">
            AI 인프라와 보안,
            <br />
            한 팀에 맡기세요.
          </h2>
          <p className="mx-auto mt-6 max-w-[560px] break-keep text-[17px] leading-[1.6] text-fg-muted">
            GPU 상면 견적부터 보안 진단까지, 전문가가 직접 답합니다.
          </p>
          <div className="mt-11 flex flex-wrap justify-center gap-3.5">
            <Link
              href="/contact/"
              className="rounded-full bg-accent px-8 py-5 text-[15px] font-bold text-canvas transition-colors hover:bg-accent-2"
            >
              무료 상담 신청
            </Link>
            <a
              href="#platform"
              className="rounded-full border border-white/25 px-8 py-5 text-[15px] font-semibold text-fg transition-colors hover:border-accent hover:text-accent"
            >
              플랫폼 살펴보기
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
