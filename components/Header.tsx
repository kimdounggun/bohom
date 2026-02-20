import { Profile } from '@/types'
import Image from 'next/image'

interface HeaderProps {
  profile: Profile
}

const LOGO_PATH = '/logo.jpg'

export default function Header({ profile }: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 py-3 sm:px-6 sm:py-4 bg-white/95 backdrop-blur-sm border-b border-slate-200/80 shadow-sm pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))]">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <a href="#" className="flex items-center h-10 sm:h-12 relative w-[140px] sm:w-[200px] shrink-0">
          <Image
            src={LOGO_PATH}
            alt={`${profile.name} 보험상담`}
            fill
            className="object-contain object-left"
            sizes="(max-width: 640px) 140px, 200px"
            priority
            quality={95}
          />
        </a>
        <a
          href="#consult"
          className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center px-5 py-3 sm:py-2 bg-primary-500 hover:bg-primary-600 text-white text-sm font-medium rounded-lg transition-colors shadow-sm"
        >
          문의하기
        </a>
      </div>
    </header>
  )
}
