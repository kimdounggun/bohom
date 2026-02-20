import Image from 'next/image'
import Link from 'next/link'
import { Profile } from '@/types'

/* Material-style SVG icons (Google/Android style) */
const IconPeople = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
)
const IconTrendingDown = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23 18 13.5 8.5 8.5 13.5 1 6" />
    <polyline points="17 18 23 18 23 12" />
  </svg>
)
const IconScissors = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="6" cy="6" r="3" />
    <circle cx="6" cy="18" r="3" />
    <line x1="20" y1="4" x2="8.12" y2="15.88" />
    <line x1="14.47" y1="14.48" x2="20" y2="20" />
    <line x1="8.12" y1="8.12" x2="12" y2="12" />
  </svg>
)
const IconSearch = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
)
const IconCheck = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 6L9 17l-5-5" />
  </svg>
)

const HERO_ICONS = [IconPeople, IconTrendingDown, IconScissors] as const

interface HeroSectionProps {
  profile: Profile
}

export default function HeroSection({ profile }: HeroSectionProps) {
  const hasImage = !!profile.profile_image_url
  const hasCTA = !!(profile.kakao_channel_url || profile.phone)
  const useHeadlineHierarchy = !!(profile.headline_sub && profile.headline_main)
  const headlineLines = profile.headline?.split('\n').filter(Boolean) ?? []
  const ctaLabel = profile.cta_text || '내 보험, 손해 보는지 바로 확인'

  return (
    <section className="relative min-h-[70vh] sm:min-h-[80vh] lg:min-h-[85vh] flex flex-col justify-center overflow-hidden bg-gradient-to-b from-white to-slate-50/50">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%230ea5e9\' fill-opacity=\'0.04\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 pt-32 pb-12 sm:px-6 sm:pt-36 sm:pb-16 lg:pt-40 lg:pb-20">
        <div
          className={`flex flex-col ${hasImage ? 'lg:flex-row lg:items-center lg:gap-16' : ''}`}
        >
          {/* 좌측: 카피 계층 + 이름 + 숫자 카드 + 슬로건 + 프로세스 + CTA */}
          <div className={`${hasImage ? 'lg:flex-1 lg:order-1' : ''}`}>
            {/* 메인 카피: 서브(작게) + 본문(1.5배 Bold) */}
            {useHeadlineHierarchy ? (
              <div className="mb-5 sm:mb-6">
                <p className="text-sm sm:text-base text-slate-500 font-semibold tracking-wide mb-1">
                  {profile.headline_sub}
                </p>
                <p className="text-xl sm:text-2xl md:text-3xl lg:text-[2rem] font-bold text-slate-800 leading-tight">
                  {profile.headline_main}
                </p>
              </div>
            ) : (
              headlineLines.length > 0 && (
                <div className="mb-4 sm:mb-5">
                  {headlineLines.map((line, i) => (
                    <p
                      key={i}
                      className="text-base sm:text-lg md:text-xl text-slate-800 font-bold leading-snug mb-1 last:mb-0"
                    >
                      {line}
                    </p>
                  ))}
                </div>
              )
            )}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-800 mb-1 sm:mb-2 tracking-tight">
              {profile.name}
            </h1>
            {profile.title && (
              <p className="text-lg sm:text-xl text-slate-600 font-medium mb-2">
                {profile.title}
              </p>
            )}
            {profile.stats_line && (
              <p className="text-sm sm:text-base text-primary-600 font-semibold mb-5 sm:mb-6">
                {profile.stats_line}
              </p>
            )}
            {/* 성과 카드: 그라데 블루 + 숫자 확대 + 아이콘 */}
            {profile.hero_stats && profile.hero_stats.length > 0 && (
              <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-5 sm:mb-6">
                {profile.hero_stats.map((stat, i) => {
                  const IconComponent = HERO_ICONS[i] ?? HERO_ICONS[0]
                  return (
                    <div
                      key={i}
                      className="bg-gradient-to-br from-primary-50 to-primary-100/90 rounded-xl border border-primary-200/60 shadow-md p-3 sm:p-4 text-center"
                    >
                      <span className="inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-2 rounded-full bg-primary-100 text-primary-600" aria-hidden>
                        <IconComponent className="w-5 h-5 sm:w-6 sm:h-6" />
                      </span>
                      <p className="text-xl sm:text-2xl md:text-3xl font-bold text-primary-700 leading-tight">
                        {stat.value}
                      </p>
                      <p className="text-xs sm:text-sm text-slate-600 mt-1 font-medium">
                        {stat.label}
                      </p>
                    </div>
                  )
                })}
              </div>
            )}
            {profile.introduction && (
              <p className="text-[15px] sm:text-base text-slate-600 leading-relaxed max-w-xl mb-4">
                {profile.introduction}
              </p>
            )}
            {/* 상담 프로세스 3단 요약 */}
            {profile.process_steps && profile.process_steps.length > 0 && (
              <ul className="space-y-1.5 mb-6 sm:mb-8 text-slate-700 text-sm sm:text-base font-medium">
                {profile.process_steps.map((step, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="flex items-center justify-center w-5 h-5 shrink-0 rounded-full bg-primary-100 text-primary-600" aria-hidden>
                      <IconCheck className="w-3 h-3" />
                    </span>
                    <span>{step}</span>
                    {i < profile.process_steps!.length - 1 && (
                      <span className="text-slate-400 ml-0.5" aria-hidden>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 inline"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            )}
            {hasCTA && (
              <Link
                href="#consult"
                className="inline-flex items-center justify-center gap-2 min-h-[60px] sm:min-h-[64px] w-full sm:w-auto px-6 sm:px-8 py-5 bg-primary-500 hover:bg-primary-600 text-white text-base sm:text-lg font-bold rounded-xl shadow-xl shadow-primary-500/25 hover:shadow-2xl hover:shadow-primary-500/30 hover:scale-[1.03] active:scale-[0.99] transition-all duration-200 border-2 border-primary-600/30"
              >
                <IconSearch className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" aria-hidden />
                {ctaLabel}
              </Link>
            )}
          </div>

          {/* 우측: 사진 — 테두리 얇게, 그림자 진하게, 글로우 제거, 크기 확대 */}
          {hasImage && (
            <div className="mt-10 sm:mt-12 lg:mt-0 lg:flex-1 lg:order-2 lg:flex lg:flex-col lg:items-end lg:justify-center">
              <div className="relative w-full max-w-[260px] sm:max-w-[300px] lg:max-w-[360px] mx-auto lg:mx-0">
                <div className="relative w-full aspect-[3/4] shrink-0">
                  <div className="absolute inset-0 rounded-lg overflow-hidden border border-slate-300/80 shadow-2xl shadow-slate-400/25">
                    <Image
                      src={profile.profile_image_url!}
                      alt={profile.name}
                      fill
                      priority
                      quality={90}
                      sizes="(max-width: 640px) 260px, (max-width: 1024px) 300px, 360px"
                      className="object-cover object-[50%_20%]"
                    />
                  </div>
                </div>
                <p className="text-center text-sm text-slate-500 mt-3 font-medium">
                  보험 리모델링 컨설턴트
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
