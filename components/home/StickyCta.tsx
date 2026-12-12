'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { CONTACT } from '@/lib/site'

/*
 * 메인 하단 고정 상담 바. 첫 화면을 지나면 나타나고, 마지막 상담 섹션(#cta)이
 * 보이면 숨깁니다(같은 버튼이 두 번 보이지 않게).
 * 왼쪽 아래 맨 위로 버튼(bottom-24)과 오른쪽 아래 채팅 버튼 사이, 가운데에 둡니다.
 */
export default function StickyCta() {
  const [past, setPast] = useState(false)
  const [atCta, setAtCta] = useState(false)

  useEffect(() => {
    const onScroll = () => setPast(window.scrollY > 640)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    const cta = document.getElementById('cta')
    const io = cta ? new IntersectionObserver(([e]) => setAtCta(e.isIntersecting), { threshold: 0.2 }) : null
    if (cta && io) io.observe(cta)
    return () => {
      window.removeEventListener('scroll', onScroll)
      io?.disconnect()
    }
  }, [])

  const show = past && !atCta

  return (
    <div
      aria-hidden={!show}
      className={`fixed bottom-5 left-1/2 z-[9996] -translate-x-1/2 transition-all duration-300 ${
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'
      }`}
    >
      <div className="flex items-center gap-2 rounded-full border border-accent/40 bg-canvas/85 p-1.5 shadow-[0_10px_40px_rgba(0,0,0,.5),0_0_30px_rgba(45,212,191,.15)] backdrop-blur-md">
        <span className="hidden pl-4 pr-2 text-[14px] text-fg-muted md:inline">
          <b className="text-accent">무료</b> AI 인프라 상담 · 간편 견적
        </span>
        <Link
          href="/contact/"
          tabIndex={show ? 0 : -1}
          className="whitespace-nowrap rounded-full bg-accent px-5 py-2.5 text-[14px] font-bold text-canvas transition-colors hover:bg-accent-2"
        >
          무료 상담 신청
        </Link>
        <a
          href={`mailto:${CONTACT.email}`}
          tabIndex={show ? 0 : -1}
          className="whitespace-nowrap rounded-full border border-white/20 px-4 py-2.5 text-[14px] font-semibold text-fg transition-colors hover:border-accent hover:text-accent"
        >
          이메일
        </a>
      </div>
    </div>
  )
}
