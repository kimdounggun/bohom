import { Profile } from '@/types'

interface HeaderProps {
  profile: Profile
}

export default function Header({ profile }: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-6 py-4 bg-white/95 backdrop-blur-sm border-b border-slate-200/80 shadow-sm">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <a href="#" className="flex items-center gap-1">
          <span className="text-primary-600 font-semibold text-lg">{profile.name}</span>
          <span className="text-slate-700 font-semibold text-lg">보험 상담</span>
        </a>
        <a
          href="#consult"
          className="px-5 py-2 bg-primary-500 hover:bg-primary-600 text-white text-sm font-medium rounded-lg transition-colors shadow-sm"
        >
          문의하기
        </a>
      </div>
    </header>
  )
}
