import Nav from '@/components/Nav'
import { MAINTENANCE, SITE_NAME, SITE_ORIGIN } from '@/lib/site'
import { SEO_DEFAULT_DESCRIPTION } from '@/lib/seo'
import HomeLanding from '@/components/home/HomeLanding'
import Footer from '@/components/Footer'
import ScrollTop from '@/components/ScrollTop'
import Maintenance from '@/components/Maintenance'

export default function Home() {
  // 리뉴얼 중에는 안내 한 장만 내보냅니다. 아래 JSON-LD 도 함께 빠집니다 —
  // 서비스 목록을 구조화 데이터로 알리면서 화면에는 안 보여주면 안 됩니다.
  if (MAINTENANCE) return <Maintenance />

  const site = SITE_ORIGIN
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${site}/#website`,
        url: site,
        name: SITE_NAME,
        inLanguage: 'ko-KR',
        description: SEO_DEFAULT_DESCRIPTION,
        publisher: { '@id': `${site}/#organization` },
      },
      {
        '@type': 'Organization',
        '@id': `${site}/#organization`,
        name: SITE_NAME,
        // 사업자등록상 법인명. 브랜드명과 달라 함께 싣습니다.
        legalName: '주식회사 스트리밍랩스',
        url: site,
        description: SEO_DEFAULT_DESCRIPTION,
        logo: {
          '@type': 'ImageObject',
          url: `${site}/logo.png`,
        },
        image: `${site}/opengraph-image.png`,
        // 주소·전화·이메일은 검색엔진이 사업체 신뢰도를 판단할 때 보는 항목입니다.
        // Footer 에 이미 표기된 값과 같은 값을 씁니다.
        address: {
          '@type': 'PostalAddress',
          streetAddress: '마곡중앙6로 21, 508호',
          addressLocality: '강서구',
          addressRegion: '서울특별시',
          addressCountry: 'KR',
        },
        contactPoint: [
          {
            '@type': 'ContactPoint',
            contactType: 'sales',
            telephone: '+82-505-924-1004',
            email: 'contact@lunarflux.ai',
            areaServed: 'KR',
            availableLanguage: ['ko', 'en'],
          },
        ],
        sameAs: [site],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: `${SITE_NAME} 서비스`,
          // 서비스 목록 순서를 실제 주력에 맞춥니다 — GPU 서버 코로케이션 → 보안 4축 → 서버 운영.
          itemListElement: [
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'GPU 가상서버',
                description:
                  '신청형 GPU 가상서버. 추론형 · 학습형 · 커스텀, GPU 드라이버와 AI 실행 환경 사전 구성.',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'GPU 서버 코로케이션',
                description:
                  '고객 GPU 서버 입주 · 고전력 상면 임대. 랙당 최대 40kW, GPU 전용 냉각, 이중화 전력, 10G/40G 네트워크, 24시간 관제.',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: '네트워크 보안 / 차세대 방화벽',
                description:
                  '자체 개발 NGFW Lunarflux Guard(NGFW·WAF·로컬 AI 융합 어플라이언스), IDS/IPS 침입탐지, 제로트러스트 설계, 스트림 이상탐지.',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: '클라우드 보안',
                description:
                  '클라우드 보안 형상 진단(CSPM), 컨테이너·쿠버네티스 워크로드 보호(CWPP), 권한 정리 및 컴플라이언스 매핑.',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'AI · 데이터 보안',
                description: '생성형 AI 유출·프롬프트 인젝션 점검(LLM 보안 감사), 실시간 딥페이크 탐지.',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: '보안 운영 / 24시간 관제',
                description: 'AI 자율 보안 관제(SOC), LLM 기반 관제 에이전트로 탐지→분석→대응 자동화.',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: '서버 운영',
                description: '서버 임대, 위탁운영, HA·DB 이중화, 장애 복구 및 이전.',
              },
            },
          ],
        },
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Nav />
      <main id="main-content">
        {/* 2026-12-13 글로벌 브랜드형 리디자인. 히어로 → GPU 서버 코로케이션 →
            AI 보안 플랫폼 → Guard → 서버 운영 → 상담. 예전 Hero·Flagship·
            Services·ClosingCta 는 git 기록에 있습니다. */}
        <HomeLanding />
      </main>
      <Footer />
      <ScrollTop />
    </>
  )
}
