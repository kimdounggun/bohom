import { Profile } from '@/types'
import Image from 'next/image'

interface HeaderProps {
  profile: Profile
}

const LOGO_PATH = '/logo.jpg'

const NAV_ITEMS = [
  { href: '#career', label: '경력' },
  { href: '#certification', label: '자격증' },
  { href: '#cases', label: '처리사례' },
  { href: '#reviews', label: '후기' },
  { href: '#consult-method', label: '상담방식' },
  { href: '#consult', label: '상담신청' },
] as const

export default function Header({ profile }: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 py-3 sm:px-6 sm:py-4 bg-white/95 backdrop-blur-sm border-b border-slate-200/80 shadow-sm pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))]">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
        <a href="#" className="flex items-center h-8 sm:h-9 relative w-[112px] sm:w-[140px] shrink-0" title={profile.name}>
          <Image
            src={LOGO_PATH}
            alt={`${profile.name} 보험상담`}
            fill
            className="object-contain object-left"
            sizes="(max-width: 640px) 112px, 140px"
            priority
            quality={95}
          />
        </a>
        <nav className="flex items-center gap-1 sm:gap-2 overflow-x-auto shrink min-w-0 py-1 scrollbar-hide" aria-label="섹션 이동">
          {NAV_ITEMS.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className="shrink-0 min-h-[44px] inline-flex items-center justify-center px-3 sm:px-4 py-2 text-slate-600 hover:text-primary-600 hover:bg-primary-50 text-sm font-medium rounded-lg transition-colors whitespace-nowrap"
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
