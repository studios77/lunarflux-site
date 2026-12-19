import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import ScrollTop from '@/components/ScrollTop'
import ServiceIcon from '@/components/ServiceIcon'
import Maintenance from '@/components/Maintenance'
import type { ServiceData } from '@/lib/servicesData'
import { getRelatedServices } from '@/lib/servicesData'
import { MAINTENANCE, SITE_NAME, SITE_ORIGIN, serviceCanonicalUrl } from '@/lib/site'

const SECTION = 'py-20 md:py-28'
const TH = 'border-b border-line px-5 py-3.5 text-center font-mono text-label font-normal uppercase tracking-[0.1em] text-fg-subtle'
const TD = 'border-b border-line px-5 py-3.5 text-center text-meta text-fg-muted'

/**
 * 섹션 머리말.
 *
 * 예전에는 전부 <div> 라 문서에 h1 하나와 h2 하나뿐이었습니다. 검색엔진과
 * 스크린리더 모두 페이지 구조를 읽지 못했습니다. 기본을 h2 로 바꾸고,
 * 카테고리 표시처럼 제목이 아닌 자리에만 as="div" 를 씁니다.
 */
function SectionLabel({
  children,
  muted,
  as = 'h2',
}: {
  children: React.ReactNode
  muted?: boolean
  as?: 'h2' | 'div'
}) {
  const Tag = as
  return (
    <Tag
      className={`mb-4 flex items-center gap-2.5 font-mono text-label font-normal uppercase tracking-[0.15em] ${
        muted ? 'text-fg-subtle' : 'text-accent-2'
      }`}
    >
      {!muted && <span className="inline-block h-px w-6 bg-accent-2" />}
      {children}
    </Tag>
  )
}

/**
 * `extra` 는 마지막 상담 섹션 앞에 끼워 넣을 상품 전용 영역(요금제·신청서 등)입니다.
 * `ctaHref` 를 주면 하단 버튼이 /contact 대신 그곳(예: '#order')으로 갑니다.
 */
export default function ServiceDetailPage({
  s,
  extra,
  ctaHref = '/contact',
}: {
  s: ServiceData
  extra?: React.ReactNode
  ctaHref?: string
}) {
  // 리뉴얼 중에는 18개 서비스 상세가 전부 안내 한 장으로 바뀝니다.
  // 서비스 내용과 JSON-LD 가 HTML 에 아예 담기지 않으므로, 주소를 직접
  // 쳐도 볼 수 없습니다. 라우트별로 막지 않고 여기 한 곳에서 처리합니다.
  if (MAINTENANCE) return <Maintenance />

  // Service 와 BreadcrumbList 를 한 그래프로 묶습니다.
  // 이동경로가 있으면 검색 결과에 "lunarflux.ai › 서비스 › 제품명" 이 표시돼
  // 클릭률이 올라가고, 사이트 구조도 함께 전달됩니다.
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: s.seoH1 || s.name,
        alternateName: s.name,
        description: s.desc,
        provider: {
          '@type': 'Organization',
          name: SITE_NAME,
          url: SITE_ORIGIN,
        },
        url: serviceCanonicalUrl(s.slug),
        category: s.cat,
        serviceType: s.name,
        areaServed: { '@type': 'Country', name: 'KR' },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: '홈', item: `${SITE_ORIGIN}/` },
          { '@type': 'ListItem', position: 2, name: s.cat, item: `${SITE_ORIGIN}/#services` },
          { '@type': 'ListItem', position: 3, name: s.name, item: serviceCanonicalUrl(s.slug) },
        ],
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Nav·Footer는 <main> 밖에 둡니다. 랜드마크가 겹치면 스크린리더의
          "본문으로 건너뛰기"가 내비게이션부터 읽습니다. */}
      <Nav />
      <main id="main-content" className="min-h-screen bg-canvas text-fg">
        <section className="container-page pb-20 pt-32 md:pb-28 md:pt-36">
          {/* 카테고리는 제목이 아니므로 div 로 둡니다 */}
          <SectionLabel as="div">{s.cat}</SectionLabel>
          <div className="mb-6 flex flex-col items-start gap-6 sm:flex-row">
            <div className="flex size-18 shrink-0 items-center justify-center rounded-xl border border-line-strong bg-surface text-accent">
              <ServiceIcon slug={s.slug} className="size-9" />
            </div>
            <div>
              {/* 제품·서비스명은 h1 위 브랜드 줄로 올립니다.
                  h1 에는 검색어가 담긴 seoH1 을 씁니다 — 지금까지 18개 서비스
                  모두 이 값을 정의해 두고 JSON-LD 에만 쓰고 있어, 정작 검색엔진이
                  가장 무겁게 보는 h1 에는 짧은 브랜드명만 들어가 있었습니다. */}
              {s.seoH1 && s.seoH1 !== s.name && (
                <div className="mb-2 font-mono text-meta uppercase tracking-[0.1em] text-accent">
                  {s.name}
                </div>
              )}
              <h1 className="mb-3 break-keep text-[clamp(1.85rem,4.8vw,3rem)] font-bold leading-[1.12] tracking-[-0.02em]">
                {s.seoH1 || s.name}
              </h1>
              {s.seoH2 && (
                <p className="mb-3 max-w-2xl break-keep text-lead font-semibold text-fg">{s.seoH2}</p>
              )}
              <p className="max-w-2xl break-keep text-lead leading-[1.8] text-fg-muted">{s.desc}</p>
            </div>
          </div>
        </section>

        <section className={`bg-elev ${SECTION}`}>
          <div className="container-page">
            <SectionLabel>핵심 기능</SectionLabel>
            <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
              {s.highlights.map((h, i) => (
                <div key={h.title} className="bg-elev px-8 py-10">
                  <div className="mb-3 font-mono text-label tracking-[0.1em] text-accent">
                    0{i + 1}
                  </div>
                  <div className="mb-2.5 break-keep text-[1.1rem] font-semibold">{h.title}</div>
                  <div className="break-keep text-body text-fg-muted">{h.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={SECTION}>
          <div className="container-page grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-15">
            <div>
              <SectionLabel>사양 / 스펙</SectionLabel>
              <ul className="mt-7 list-none">
                {s.specs.map(spec => (
                  <li
                    key={spec}
                    className="flex items-start gap-3 break-keep border-b border-line py-3 text-body text-fg-muted"
                  >
                    <span className="mt-0.5 shrink-0 font-mono text-label text-accent">—</span>
                    {spec}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <SectionLabel>활용 사례</SectionLabel>
              <ul className="mt-7 list-none">
                {s.useCases.map(uc => (
                  <li
                    key={uc}
                    className="flex items-start gap-3 break-keep border-b border-line py-3 text-body text-fg-muted"
                  >
                    <span className="mt-0.5 shrink-0 font-mono text-label text-accent-2">✓</span>
                    {uc}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {s.comparison && s.comparison.items.length > 0 && (
          <section className={`bg-elev ${SECTION}`}>
            <div className="container-page">
              <SectionLabel>{s.comparison.label}</SectionLabel>
              <div className="mt-6 overflow-x-auto rounded-lg border border-line">
                <table className="w-full min-w-[600px] border-collapse">
                  <thead>
                    <tr className="bg-surface">
                      <th className={`${TH} text-left`}>기능</th>
                      <th className={`${TH} min-w-40 bg-accent/6 font-bold text-accent`}>
                        {s.slug === 'aidc'
                          ? 'GPU 서버 코로케이션'
                          : s.slug === 'ultrastream'
                            ? 'UltraStreamingEngine'
                            : s.name}
                      </th>
                      {s.comparison.items[0]?.others && (
                        <>
                          <th className={TH}>A사</th>
                          <th className={TH}>B사</th>
                          <th className={TH}>C사</th>
                        </>
                      )}
                    </tr>
                  </thead>
                  <tbody>
                    {s.comparison.items.map((item, i) => (
                      <tr key={item.label} className={i % 2 === 0 ? '' : 'bg-white/[0.015]'}>
                        <td className="border-b border-line px-5 py-3.5 font-mono text-meta tracking-[0.03em] text-fg-muted">
                          {item.label}
                        </td>
                        <td className="border-b border-line bg-accent/4 px-5 py-3.5 text-center text-meta font-semibold text-accent">
                          {item.ours}
                        </td>
                        {item.others && (
                          <>
                            <td className={TD}>{item.others[0]}</td>
                            <td className={TD}>{item.others[1]}</td>
                            <td className={TD}>{item.others[2]}</td>
                          </>
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-4 break-keep font-mono text-meta text-fg-subtle">
                * 비교 정보는 각 엔진의 공개 문서 기준이며, 버전·플랜에 따라 차이가 있을 수 있습니다. 최신 정보는 각 벤더 공식 문서를 확인하세요.
              </p>
            </div>
          </section>
        )}

        {s.coloPricing && s.coloPricing.length > 0 && (
          <section className={`bg-surface ${SECTION}`}>
            <div className="container-page">
              <SectionLabel>코로케이션 요금표</SectionLabel>
              <h2 className="mb-2 text-[clamp(1.4rem,3vw,2rem)] font-bold tracking-[-0.02em]">
                상품별 월정액 요금
              </h2>
              <p className="mb-10 break-keep text-body text-fg-muted">
                모든 상품에 전력·냉각·네트워크 회선·IPMI 원격관리가 포함됩니다. 부가세(10%) 별도 적용.
              </p>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {s.coloPricing.map(plan => (
                  <div
                    key={plan.name}
                    className={`relative flex flex-col rounded-xl px-5 pb-6 pt-7 ${
                      plan.popular
                        ? 'border-[1.5px] border-accent bg-gradient-to-b from-accent/12 to-surface shadow-[0_0_32px_rgba(45,212,191,0.18)]'
                        : 'border border-line bg-surface'
                    }`}
                  >
                    {plan.popular && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-accent px-3.5 py-0.5 font-mono text-label font-bold tracking-[0.08em] text-canvas">
                        POPULAR
                      </div>
                    )}
                    <div
                      className={`mb-2 font-mono text-label uppercase tracking-[0.12em] ${
                        plan.popular ? 'text-accent' : 'text-fg-subtle'
                      }`}
                    >
                      {plan.size}
                    </div>
                    <div className="mb-4 break-keep text-base font-bold text-fg">{plan.name}</div>
                    <div
                      className={`mb-1 text-[1.15rem] font-extrabold tracking-[-0.02em] ${
                        plan.popular ? 'text-accent' : 'text-fg'
                      }`}
                    >
                      {plan.price}
                    </div>
                    <div className="mb-5 font-mono text-label text-fg-subtle">{plan.note}</div>
                    <div
                      className={`flex flex-col gap-2 border-t pt-4 ${
                        plan.popular ? 'border-accent/25' : 'border-line'
                      }`}
                    >
                      {[
                        { label: '네트워크', value: plan.network },
                        { label: '냉각·보안', value: '포함' },
                        { label: 'IPMI 원격관리', value: '포함' },
                      ].map(item => (
                        <div key={item.label} className="flex justify-between text-meta text-fg-muted">
                          <span>{item.label}</span>
                          <span className="font-semibold text-fg">{item.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-6 break-keep font-mono text-meta text-fg-subtle">
                * 추가 IP, 전용 회선 업그레이드, 교차 연결(Cross Connect) 등은 별도 협의 | 장기 계약(6·12개월) 시 최대 20% 할인
              </p>
            </div>
          </section>
        )}

        {extra}

        <section className={`bg-elev text-center ${SECTION}`}>
          <div className="container-page">
            <div className="mx-auto max-w-xl">
            <h2 className="mb-4 break-keep text-[clamp(1.6rem,4vw,2.4rem)] font-bold tracking-[-0.02em]">
              지금 바로 시작하세요
            </h2>
            <p className="mb-9 break-keep text-body leading-[1.8] text-fg-muted">
              전문 엔지니어가 검토 후 24시간 내 회신드리며, 긴급 장애는 즉시 대응합니다.
            </p>
            <div className="flex flex-col items-stretch justify-center gap-4 sm:flex-row">
              <Link
                href={ctaHref}
                className="rounded bg-accent px-9 py-3.5 font-mono text-meta font-medium tracking-[0.06em] text-canvas shadow-[0_0_30px_rgba(45,212,191,0.3)] transition-colors hover:bg-accent-2"
              >
                {s.cta}
              </Link>
              <Link
                href="/#services"
                className="rounded border border-line-strong px-9 py-3.5 font-mono text-meta tracking-[0.06em] text-fg transition-colors hover:border-accent hover:text-accent"
              >
                다른 서비스 보기
              </Link>
            </div>
            </div>
          </div>
        </section>

        <section className={SECTION}>
          <div className="container-page">
            <SectionLabel muted>관련 서비스</SectionLabel>
            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {getRelatedServices(s.slug, 4).map(sv => (
                <Link
                  key={sv.slug}
                  href={`/services/${sv.slug}/`}
                  title={sv.name}
                  className="block rounded-md border border-line bg-surface px-4 py-4.5 transition-colors hover:border-accent/50"
                >
                  <ServiceIcon slug={sv.slug} className="mb-3 size-5 text-accent" />
                  <div className="mb-1.5 font-mono text-label uppercase tracking-[0.1em] text-accent">
                    {sv.cat}
                  </div>
                  <div className="mb-1.5 break-keep text-body font-semibold leading-[1.45] text-fg">
                    {sv.name}
                  </div>
                  <div className="break-keep text-meta text-fg-muted">
                    {sv.summary}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <ScrollTop />
    </>
  )
}
