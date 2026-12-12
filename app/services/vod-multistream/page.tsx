import type { Metadata } from 'next'
import ServiceDetailPage from '@/components/ServiceDetailPage'
import { findServiceBySlug } from '@/lib/servicesData'
import { serviceMetadata } from '@/lib/seo'

const s = findServiceBySlug('vod-multistream')!

/**
 * 판매를 내린 서비스입니다(lib/servicesData 의 UNLISTED_SLUGS). 페이지는 남겨 두되
 * 검색엔진이 색인하지 않도록 noindex 를 겁니다. robots.txt 로 막지 않는 이유:
 * 크롤러가 페이지를 읽지 못하면 noindex 도 보지 못해 이미 색인된 주소가 빠지지 않습니다.
 */
export const metadata: Metadata = {
  ...serviceMetadata({
    slug: 'vod-multistream',
    title: 'VOD 관리 및 멀티 리스트림 솔루션 | LunarFlux AI',
    description: '라이브 방송 자동 VOD 저장, 썸네일 생성, 유튜브·트위치·네이버 등 멀티플랫폼 동시 송출 솔루션을 제공합니다.',
    keywords: ['VOD 솔루션', '리스트림', '동시송출', '유튜브 스트리밍', '멀티플랫폼'],
  }),
  robots: { index: false, follow: false },
}

export default function Page() {
  return <ServiceDetailPage s={s} />
}
