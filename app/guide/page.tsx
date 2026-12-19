import type { Metadata } from 'next'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import Maintenance from '@/components/Maintenance'
import { GUIDES } from '@/lib/guides'
import { MAINTENANCE, SITE_NAME } from '@/lib/site'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  path: '/guide/',
  title: `GPU 서버 코로케이션 가이드 | ${SITE_NAME}`,
  description:
    'GPU 서버 코로케이션 비용, 랙당 40kW 고전력 데이터센터, GPU 서버 전력 · 발열 계산법 등 GPU 서버를 맡기기 전에 알아 둘 내용을 정리했습니다.',
  keywords: ['GPU 서버 코로케이션 가이드', 'GPU 서버 코로케이션 비용', '고전력 랙', '40kW 랙'],
})

export default function GuideIndex() {
  if (MAINTENANCE) return <Maintenance />

  return (
    <>
      <Nav />
      <main id="main-content" className="min-h-screen bg-canvas text-fg">
        <section className="container-page pb-24 pt-32 md:pt-36">
          <div className="mb-3 flex items-center gap-2.5 font-mono text-label uppercase tracking-[0.15em] text-accent-2">
            <span className="inline-block h-px w-6 bg-accent-2" />
            Guide
          </div>
          <h1 className="mb-4 break-keep text-[clamp(2rem,5vw,3rem)] font-bold leading-[1.12] tracking-[-0.02em]">
            GPU 서버 코로케이션 가이드
          </h1>
          <p className="mb-12 max-w-xl break-keep text-lead text-fg-muted">
            GPU 서버를 데이터센터에 맡기기 전에 알아 두면 좋은 비용 · 전력 · 냉방 이야기를 정리했습니다.
          </p>

          <ul className="grid list-none grid-cols-1 gap-4 md:grid-cols-2">
            {GUIDES.map(g => (
              <li key={g.slug}>
                <Link
                  href={`/guide/${g.slug}/`}
                  className="group block h-full rounded-xl border border-line bg-surface/60 px-6 py-6 transition-colors hover:border-accent/50"
                >
                  <span className="block break-keep text-[1.15rem] font-bold text-fg group-hover:text-accent">{g.h1}</span>
                  <span className="mt-2 block break-keep text-meta text-fg-subtle">{g.description}</span>
                  <time dateTime={g.updated} className="mt-4 block font-mono text-label text-fg-subtle">
                    {g.updated}
                  </time>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </>
  )
}
