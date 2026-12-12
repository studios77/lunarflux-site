import type { Metadata } from 'next'
import ServiceDetailPage from '@/components/ServiceDetailPage'
import { findServiceBySlug } from '@/lib/servicesData'
import { serviceMetadata } from '@/lib/seo'

const s = findServiceBySlug('server-rental')!

export const metadata: Metadata = serviceMetadata({
  slug: 'server-rental',
  title: '고성능 전용서버 · 가상서버 임대 | LunarFlux AI',
  description: '베어메탈 전용서버와 KVM 가상서버(VPS)를 필요한 사양으로 임대합니다. 전력·냉각·네트워크 포함, IPMI 원격관리를 지원합니다.',
  keywords: ['서버 임대', '전용서버', '가상서버', 'VPS', '베어메탈'],
})

export default function Page() {
  return <ServiceDetailPage s={s} />
}
