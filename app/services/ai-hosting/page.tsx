import type { Metadata } from 'next'
import ServiceDetailPage from '@/components/ServiceDetailPage'
import AiHostingOrder from '@/components/AiHostingOrder'
import { findServiceBySlug } from '@/lib/servicesData'
import { serviceMetadata } from '@/lib/seo'

// 상품명은 GPU 가상서버입니다. 주소(ai-hosting)는 처음 공개한 그대로 둡니다.
const s = findServiceBySlug('ai-hosting')!

export const metadata: Metadata = serviceMetadata({
  slug: 'ai-hosting',
  title: 'GPU 가상서버 · AI GPU 서버 신청 | LunarFlux AI',
  description:
    'GPU가 할당된 가상서버를 AI 실행 환경까지 구성해 드리는 신청형 GPU 가상서버. 추론형·학습형·커스텀 요금제를 신청하면 접속 정보를 이메일로 보내드립니다.',
  keywords: ['GPU 가상서버', 'GPU 서버', 'GPU 클라우드', 'GPU VPS', 'GPU 서버 호스팅', 'AI 서버', 'LLM 서버'],
})

export default function Page() {
  return <ServiceDetailPage s={s} extra={<AiHostingOrder />} ctaHref="#order" />
}
