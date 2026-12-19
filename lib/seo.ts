import type { Metadata } from 'next'
import { MAINTENANCE, SITE_NAME, SITE_ORIGIN, serviceCanonicalUrl } from './site'

/**
 * 브라우저 탭과 검색 결과에 뜨는 기본 제목·설명.
 *
 * 예전 값은 "최고의 스트리밍솔루션·AI 보안·인프라" 였습니다. 두 가지를 고쳤습니다.
 *  - 스트리밍이 앞에 있어 보안 전문사로 읽히지 않았습니다. 주력이 자체 개발한
 *    차세대 방화벽이므로 순서를 뒤집었습니다.
 *  - "최고의" 같은 최상급 표현은 근거를 대기 어렵고 표시광고 측면에서도
 *    불리합니다. 무엇을 하는지로 대체했습니다.
 *
 * 2026-12-13: AI 코로케이션 · AI 보안 전문 회사로 개편하며 AI 코로케이션을
 * 앞에 두고, 스트리밍·일반 IDC 호스팅 문구를 뺐습니다.
 *
 * 2026-12-13(2): GPU 가상서버 · AI 서버 보안을 더했습니다.
 * 2026-12-19: 주력 검색어를 'AI 코로케이션' → 'GPU 서버 코로케이션' 으로 바꿨습니다.
 * 'AI 코로케이션' 은 자매 사이트 dmns.co.kr 이 1위인 검색어라 같은 페이지로 경쟁하지 않게
 * 나눴습니다. 'AI 코로케이션' 을 다시 앞에 두지 마세요.
 *
 * 제목은 검색 결과에서 잘리지 않도록 40자 안쪽으로 유지합니다.
 */
export const SEO_DEFAULT_TITLE = `${SITE_NAME} | GPU 서버 코로케이션 · GPU 가상서버 · AI 서버 보안`

export const SEO_DEFAULT_DESCRIPTION =
  'GPU 서버 코로케이션 · GPU 가상서버 · AI 서버 보안 전문 기업. 랙당 최대 40kW GPU 서버 코로케이션, 신청형 GPU 가상서버, 자체 개발 차세대 방화벽 Lunarflux Guard와 24시간 AI 보안 관제를 제공합니다.'

/**
 * 검색어. 실제 제공 서비스 순서대로 둡니다 — GPU 서버 코로케이션 → GPU 가상서버 → 보안 → 서버 운영.
 */
export const SEO_KEYWORDS: string[] = [
  // GPU 서버 코로케이션 (주력)
  'GPU 서버 코로케이션',
  'GPU 코로케이션',
  'GPU 서버 상면 임대',
  '고전력 코로케이션',
  '상면 임대',
  '고전력 랙',
  'AIDC',
  'AI 데이터센터',

  // GPU 가상서버
  'GPU 가상서버',
  'GPU 서버 임대',
  'GPU 클라우드',
  'GPU 서버 호스팅',
  'AI 서버',
  'LLM 서버',

  // AI 서버 보안
  'AI 서버 보안',
  'GPU 서버 보안',
  '서버 보안',
  '보안 코로케이션',

  // 자체 개발 보안 제품
  'Lunarflux Guard',
  'NGFW',
  '차세대 방화벽',
  'WAF',
  '웹방화벽',
  '통합 보안 어플라이언스',
  '봇 차단',

  // 네트워크 보안
  '네트워크 보안',
  'IDS',
  'IPS',
  '침입탐지',
  '제로트러스트',
  '스트림 이상탐지',

  // 클라우드 보안
  '클라우드 보안',
  'CSPM',
  '클라우드 보안 진단',
  'CWPP',
  '컨테이너 보안',
  '쿠버네티스 보안',

  // AI · 데이터 보안
  'AI 보안',
  'LLM 보안',
  '딥페이크 탐지',
  '프롬프트 인젝션',

  // 보안 운영
  'AI 보안 관제',
  'SOC',
  'SIEM',
  'SOAR',
  '보안 관제',

  // 서버 운영
  '서버 임대',
  '위탁운영',
  'HA',
  'DB 이중화',
  '장애 복구',
  '시스템 이전',

  // 브랜드
  'LunarFlux AI',
  'lunarflux.ai',
]

/**
 * 공유 카드 이미지.
 *
 * app/opengraph-image.png 파일 규약이 만드는 /opengraph-image.png 를 그대로
 * 가리킵니다. metadataBase 가 절대 URL 로 확장해 주므로 경로만 적으면 됩니다.
 *
 * 아래 두 함수가 openGraph 를 정의하는 순간 루트 레이아웃의 openGraph 는
 * 통째로 대체됩니다 — 필드 단위로 합쳐지지 않습니다. images 를 빼면
 * 상속되는 것이 아니라 그냥 사라져서, 홈을 뺀 전 페이지가 og:image 없이
 * 나갔습니다(카톡·슬랙에 썸네일 자체가 안 뜸). 여기서 항상 붙입니다.
 */
const OG_IMAGE = {
  url: '/opengraph-image.png',
  width: 1200,
  height: 630,
  alt: `${SITE_NAME} — GPU 서버 코로케이션 · GPU 가상서버 · AI 서버 보안`,
}

/**
 * 서비스 상세 페이지 메타데이터.
 *
 * 예전에는 18개 페이지가 title·description·canonical 만 갖고 openGraph 는
 * 루트 레이아웃 것을 상속했습니다. 그래서 어느 서비스 페이지를 공유하든
 * 카카오톡·슬랙에 홈 카드가 떴습니다.
 *
 * 여기서 한 번에 만들어 주면 제목을 고칠 때 OG 가 따라오지 않는 일이 없습니다.
 */
export function serviceMetadata(opts: {
  slug: string
  title: string
  description: string
  keywords?: string[]
}): Metadata {
  // 리뉴얼 중에는 페이지별 메타데이터를 내보내지 않습니다. 빈 객체를 주면
  // 루트 레이아웃의 값(리뉴얼 제목·설명·noindex)이 그대로 쓰입니다.
  // 본문이 안내 한 장인데 제목만 서비스명으로 남으면 검색 결과와 공유
  // 카드가 실제 내용과 어긋납니다. canonical 도 함께 빠집니다 — noindex 와
  // 같이 쓰면 모순된 지시가 되기 때문입니다.
  if (MAINTENANCE) return {}

  const url = serviceCanonicalUrl(opts.slug)
  return {
    title: opts.title,
    description: opts.description,
    keywords: opts.keywords,
    alternates: { canonical: url },
    openGraph: {
      title: opts.title,
      description: opts.description,
      url,
      siteName: SITE_NAME,
      locale: 'ko_KR',
      type: 'website',
      images: [OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title: opts.title,
      description: opts.description,
      images: [OG_IMAGE.url],
    },
  }
}

/** 서비스 외 정적 페이지(문의 등) 메타데이터 */
export function pageMetadata(opts: {
  path: string
  title: string
  description: string
  keywords?: string[]
}): Metadata {
  // 리뉴얼 중 동작은 serviceMetadata 와 같습니다. 위 주석 참고.
  if (MAINTENANCE) return {}

  const url = `${SITE_ORIGIN}${opts.path}`
  return {
    title: opts.title,
    description: opts.description,
    keywords: opts.keywords,
    alternates: { canonical: url },
    openGraph: {
      title: opts.title,
      description: opts.description,
      url,
      siteName: SITE_NAME,
      locale: 'ko_KR',
      type: 'website',
      images: [OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title: opts.title,
      description: opts.description,
      images: [OG_IMAGE.url],
    },
  }
}
