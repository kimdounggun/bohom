'use client'

import { Profile } from '@/types'
import ConsultationForm from '@/components/ConsultationForm'

interface CTASectionProps {
  profile: Profile
}

export default function CTASection({ profile }: CTASectionProps) {
  return (
    <>
      <section id="consult" className="py-12 px-4 sm:py-16 sm:px-6 relative scroll-mt-16 sm:scroll-mt-20 bg-white border-t border-slate-200">
        <div className="max-w-4xl mx-auto">
          <p className="text-center text-slate-600 mb-6 sm:mb-8 text-[15px] sm:text-base">편한 방법으로 연락해 주세요</p>
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 justify-center mb-10 sm:mb-14">
            {profile.kakao_channel_url && (
              <a
                href={profile.kakao_channel_url}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[52px] w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#FEE500] hover:bg-[#FDD835] text-gray-900 font-bold py-4 px-6 sm:py-5 sm:px-10 rounded-2xl transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 border-2 border-amber-200/50 text-base sm:text-lg"
              >
                <svg className="w-6 h-6 sm:w-7 sm:h-7 shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 3c5.799 0 10.5 3.664 10.5 8.185 0 4.52-4.701 8.184-10.5 8.184a13.5 13.5 0 0 1-1.727-.11l-4.408 2.883c-.501.265-.678.236-.472-.413l.892-3.678c-2.88-1.46-4.785-3.99-4.785-6.866C1.5 6.665 6.201 3 12 3z" />
                </svg>
                카카오톡 상담
              </a>
            )}
            {profile.phone && (
              <a
                href={`tel:${profile.phone}`}
                className="min-h-[52px] w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-primary-500 hover:bg-primary-600 text-white font-bold py-4 px-6 sm:py-5 sm:px-10 rounded-2xl transition-all duration-200 shadow-lg shadow-primary-500/40 hover:shadow-xl hover:shadow-primary-500/50 hover:-translate-y-0.5 active:translate-y-0 border-2 border-primary-600/30 text-base sm:text-lg"
              >
                <svg className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                전화 상담
              </a>
            )}
          </div>

          <div className="mb-5 sm:mb-6">
            <h3 className="text-xl sm:text-2xl font-bold text-slate-800 mb-1 sm:mb-2 text-center">상담 신청</h3>
            <p className="text-slate-600 text-center text-sm mb-2">
              아래 양식을 작성해주시면 빠르게 연락드리겠습니다.
            </p>
          </div>
          <ConsultationForm
            profileId={profile.id}
            embedded
          />
        </div>
      </section>

      {profile.kakao_channel_url && (
        <a
          href={profile.kakao_channel_url}
          target="_blank"
          rel="noopener noreferrer"
          className="fixed z-50 w-14 h-14 min-w-[56px] min-h-[56px] bg-primary-500 hover:bg-primary-600 rounded-full flex items-center justify-center shadow-lg shadow-primary-500/30 transition-all duration-200 hover:scale-110 right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1.5rem,env(safe-area-inset-bottom))]"
          aria-label="카카오톡 상담"
        >
          <span className="relative">
            <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 3c5.799 0 10.5 3.664 10.5 8.185 0 4.52-4.701 8.184-10.5 8.184a13.5 13.5 0 0 1-1.727-.11l-4.408 2.883c-.501.265-.678.236-.472-.413l.892-3.678c-2.88-1.46-4.785-3.99-4.785-6.866C1.5 6.665 6.201 3 12 3z" />
            </svg>
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white" />
          </span>
        </a>
      )}
    </>
  )
}
