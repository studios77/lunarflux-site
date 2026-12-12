import type { Metadata } from 'next'
import ServiceDetailPage from '@/components/ServiceDetailPage'
import AiHostingOrder from '@/components/AiHostingOrder'
import { findServiceBySlug } from '@/lib/servicesData'
import { serviceMetadata } from '@/lib/seo'

const s = findServiceBySlug('ai-hosting')!

export const metadata: Metadata = serviceMetadata({
  slug: 'ai-hosting',
  title: 'AI 호스팅 · GPU AI 서버 신청 | LunarFlux AI',
  description:
    'GPU 서버와 AI 실행 환경을 미리 구성해 드리는 신청형 AI 호스팅. LLM 추론 서버, AI 개발·학습 서버, 전용 GPU 서버를 신청하면 접속 정보를 이메일로 보내드립니다.',
  keywords: ['AI 호스팅', 'GPU 호스팅', 'GPU 서버 임대', 'LLM 서버', 'AI 서버 호스팅', 'LLM 호스팅'],
})

export default function Page() {
  return <ServiceDetailPage s={s} extra={<AiHostingOrder />} ctaHref="#order" />
}
