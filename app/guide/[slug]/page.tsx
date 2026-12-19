import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import Maintenance from '@/components/Maintenance'
import { findGuide, GUIDES } from '@/lib/guides'
import { getServiceBySlug } from '@/lib/servicesData'
import { MAINTENANCE, pageCanonicalUrl, SITE_NAME, SITE_ORIGIN } from '@/lib/site'
import { pageMetadata } from '@/lib/seo'

/** 정적 내보내기라 글 목록에 없는 주소는 만들지 않습니다. */
export const dynamicParams = false

export function generateStaticParams() {
  return GUIDES.map(g => ({ slug: g.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const g = findGuide(slug)
  if (!g) return {}
  return pageMetadata({
    path: `/guide/${g.slug}/`,
    title: g.title,
    description: g.description,
    keywords: g.keywords,
  })
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  if (MAINTENANCE) return <Maintenance />

  const { slug } = await params
  const g = findGuide(slug)
  if (!g) notFound()

  const url = pageCanonicalUrl(`/guide/${g.slug}/`)
  const related = g.related.map(s => getServiceBySlug(s)).filter(s => s !== undefined)

  // Article · FAQPage · BreadcrumbList 를 한 그래프로 묶습니다.
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: g.h1,
        description: g.description,
        datePublished: g.published,
        dateModified: g.updated,
        inLanguage: 'ko-KR',
        mainEntityOfPage: url,
        image: `${SITE_ORIGIN}/opengraph-image.png`,
        author: { '@type': 'Organization', name: SITE_NAME, url: SITE_ORIGIN },
        publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE_ORIGIN },
      },
      {
        '@type': 'FAQPage',
        mainEntity: g.faq.map(f => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: '홈', item: `${SITE_ORIGIN}/` },
          { '@type': 'ListItem', position: 2, name: '가이드', item: pageCanonicalUrl('/guide/') },
          { '@type': 'ListItem', position: 3, name: g.h1, item: url },
        ],
      },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Nav />
      <main id="main-content" className="min-h-screen bg-canvas text-fg">
        <article className="container-page pb-24 pt-32 md:pt-36">
          <div className="mx-auto max-w-3xl">
            <nav aria-label="이동 경로" className="mb-6 text-meta text-fg-subtle">
              <Link href="/" className="hover:text-accent">홈</Link>
              <span className="mx-2">/</span>
              <Link href="/guide/" className="hover:text-accent">가이드</Link>
            </nav>

            <h1 className="mb-4 break-keep text-[clamp(1.9rem,4.5vw,2.75rem)] font-bold leading-[1.2] tracking-[-0.02em]">
              {g.h1}
            </h1>
            <p className="mb-10 font-mono text-label text-fg-subtle">
              <time dateTime={g.updated}>{g.updated}</time> · {SITE_NAME}
            </p>
            <p className="mb-12 break-keep text-lead text-fg-muted">{g.lead}</p>

            {g.sections.map(sec => (
              <section key={sec.heading} className="mb-12">
                <h2 className="mb-4 break-keep text-[1.4rem] font-bold tracking-[-0.02em]">{sec.heading}</h2>
                {sec.paragraphs.map(p => (
                  <p key={p} className="mb-4 break-keep text-body text-fg-muted">{p}</p>
                ))}
                {sec.list && (
                  <ul className="mt-2 list-none space-y-2">
                    {sec.list.map(li => (
                      <li key={li} className="flex gap-3 break-keep text-body text-fg-muted">
                        <span aria-hidden className="mt-[0.7em] size-1.5 shrink-0 rounded-full bg-accent" />
                        <span>{li}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <section className="mb-12">
              <h2 className="mb-5 break-keep text-[1.4rem] font-bold tracking-[-0.02em]">자주 묻는 질문</h2>
              <div className="space-y-3">
                {g.faq.map(f => (
                  <details key={f.q} className="group rounded-xl border border-line bg-surface/60 px-5 py-4">
                    <summary className="cursor-pointer break-keep text-body font-semibold text-fg">{f.q}</summary>
                    <p className="mt-3 break-keep text-body text-fg-muted">{f.a}</p>
                  </details>
                ))}
              </div>
            </section>

            <section className="mb-12">
              <h2 className="mb-5 break-keep text-[1.25rem] font-bold tracking-[-0.02em]">관련 서비스</h2>
              <ul className="grid list-none grid-cols-1 gap-3 sm:grid-cols-3">
                {related.map(s => (
                  <li key={s.slug}>
                    <Link
                      href={`/services/${s.slug}/`}
                      className="group block h-full rounded-xl border border-line bg-surface/60 px-5 py-4 transition-colors hover:border-accent/50"
                    >
                      <span className="block break-keep text-body font-semibold text-fg group-hover:text-accent">{s.name}</span>
                      <span className="mt-1 block break-keep text-meta text-fg-subtle">{s.summary}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            <div className="rounded-2xl border border-accent/30 bg-surface/60 px-6 py-7">
              <p className="mb-4 break-keep text-body text-fg">
                서버 대수와 소비전력을 알려 주시면 필요한 전력과 구성을 계산해 맞춤 견적을 드립니다.
              </p>
              <Link
                href="/contact/"
                className="inline-flex min-h-11 items-center rounded-lg bg-accent px-5 font-semibold text-canvas transition-opacity hover:opacity-90"
              >
                무료 상담 신청
              </Link>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  )
}
