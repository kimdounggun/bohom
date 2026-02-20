import Image from 'next/image'
import Link from 'next/link'
import { Profile } from '@/types'

interface HeroSectionProps {
  profile: Profile
}

export default function HeroSection({ profile }: HeroSectionProps) {
  const hasImage = !!profile.profile_image_url
  const hasCTA = !!(profile.kakao_channel_url || profile.phone)
  const headlineLines = profile.headline?.split('\n').filter(Boolean) ?? []
  const ctaLabel = profile.cta_text || '내 보험, 손해 보는지 바로 확인'

  return (
    <section className="relative min-h-[70vh] sm:min-h-[80vh] lg:min-h-[85vh] flex flex-col justify-center overflow-hidden bg-gradient-to-b from-white to-slate-50/50">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%230ea5e9\' fill-opacity=\'0.04\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 pt-24 pb-12 sm:px-6 sm:pt-28 sm:pb-16 lg:py-20">
        <div
          className={`flex flex-col ${hasImage ? 'lg:flex-row lg:items-center lg:gap-16' : ''}`}
        >
          {/* 좌측: 카피 + 이름 + 숫자 요약 + 성과 카드 + 슬로건 + CTA */}
          <div className={`${hasImage ? 'lg:flex-1 lg:order-1' : ''}`}>
            {/* 메인 카피: 결과가 보이게 */}
            {headlineLines.length > 0 && (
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
            {/* 성과 요약 카드 3개 */}
            {profile.hero_stats && profile.hero_stats.length > 0 && (
              <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-5 sm:mb-6">
                {profile.hero_stats.map((stat, i) => (
                  <div
                    key={i}
                    className="bg-white/90 backdrop-blur rounded-xl border border-slate-200/80 shadow-sm p-3 sm:p-4 text-center"
                  >
                    <p className="text-lg sm:text-xl md:text-2xl font-bold text-primary-600 leading-tight">
                      {stat.value}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-600 mt-0.5 font-medium">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            )}
            {profile.introduction && (
              <p className="text-[15px] sm:text-base text-slate-600 leading-relaxed max-w-xl mb-6 sm:mb-8">
                {profile.introduction}
              </p>
            )}
            {hasCTA && (
              <Link
                href="#consult"
                className="inline-flex items-center justify-center min-h-[52px] w-full sm:w-auto px-6 sm:px-8 py-4 bg-primary-500 hover:bg-primary-600 text-white text-base sm:text-lg font-bold rounded-xl shadow-lg shadow-primary-500/30 hover:shadow-xl hover:-translate-y-0.5 transition-all border-2 border-primary-600/30"
              >
                {ctaLabel}
              </Link>
            )}
          </div>

          {/* 우측: 인물 사진 + 컨설턴트 캡션 */}
          {hasImage && (
            <div className="mt-10 sm:mt-12 lg:mt-0 lg:flex-1 lg:order-2 lg:flex lg:flex-col lg:items-end lg:justify-center">
              <div className="relative w-full max-w-[240px] sm:max-w-[280px] lg:max-w-[320px] mx-auto lg:mx-0">
                <div className="absolute -inset-4 sm:-inset-5 bg-gradient-to-br from-primary-100/80 to-primary-200/40 rounded-3xl blur-[1px]" />
                <div className="relative w-full aspect-[3/4] shrink-0">
                  <div className="absolute inset-0 rounded-2xl overflow-hidden border-2 border-white shadow-xl ring-1 ring-slate-200/50">
                    <Image
                      src={profile.profile_image_url!}
                      alt={profile.name}
                      fill
                      priority
                      quality={90}
                      sizes="(max-width: 640px) 240px, (max-width: 1024px) 280px, 320px"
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
