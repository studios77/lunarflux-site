import type { Metadata } from 'next'
import ServiceDetailPage from '@/components/ServiceDetailPage'
import { findServiceBySlug } from '@/lib/servicesData'
import { serviceMetadata } from '@/lib/seo'

const s = findServiceBySlug('aidc')!

export const metadata: Metadata = serviceMetadata({
  slug: 'aidc',
  title: 'GPU 서버 코로케이션 · 고전력 상면 임대 | LunarFlux AI',
  description: '내 GPU 서버를 랙당 20~40kW 고전력 상면에 그대로 입주시키는 GPU 서버 코로케이션. 발열 맞춤 공조, A/B 이중 전원, 10G/40G 회선에 차세대 방화벽 · 24시간 AI 보안 관제까지 연계합니다.',
  keywords: [
    'GPU 서버 코로케이션',
    'GPU 코로케이션',
    '상면 임대',
    'GPU 서버 상면',
    '고전력 코로케이션',
    '고전력 랙',
    'AI 데이터센터',
    'AIDC',
  ],
})

export default function Page() {
  return <ServiceDetailPage s={s} />
}
