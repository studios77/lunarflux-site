import type { Metadata } from 'next'
import ServiceDetailPage from '@/components/ServiceDetailPage'
import { findServiceBySlug } from '@/lib/servicesData'
import { serviceMetadata } from '@/lib/seo'

const s = findServiceBySlug('ultrastream')!

/**
 * 판매를 내린 서비스입니다(lib/servicesData 의 UNLISTED_SLUGS). 페이지는 남겨 두되
 * 검색엔진이 색인하지 않도록 noindex 를 겁니다. robots.txt 로 막지 않는 이유:
 * 크롤러가 페이지를 읽지 못하면 noindex 도 보지 못해 이미 색인된 주소가 빠지지 않습니다.
 */
export const metadata: Metadata = {
  ...serviceMetadata({
    slug: 'ultrastream',
    title: '초저지연 라이브 스트리밍 솔루션 (LL-HLS) | LunarFlux AI',
    description: '1~2초대 지연시간을 자랑하는 초저지연 라이브 스트리밍 솔루션. 안정적인 멀티 프로토콜 대규모 방송을 지원합니다.',
    keywords: ['초저지연 스트리밍', '라이브 스트리밍 솔루션', 'LL-HLS', 'WebRTC 방송', '인코딩 솔루션'],
  }),
  robots: { index: false, follow: false },
}

export default function Page() {
  return <ServiceDetailPage s={s} />
}
