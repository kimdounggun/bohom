import { Profile } from '@/types'

interface ConsultationMethodSectionProps {
  profile: Profile
}

export default function ConsultationMethodSection({ profile }: ConsultationMethodSectionProps) {
  if (!profile.consultation_method) return null

  return (
    <section id="consult-method" className="py-12 px-4 sm:py-16 sm:px-6 bg-white border-t border-slate-200 scroll-mt-16 sm:scroll-mt-20">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-slate-800">상담 방식</h2>
        <div className="bg-primary-50 rounded-xl p-4 sm:p-6 border border-primary-100">
          <p className="text-slate-700 leading-relaxed whitespace-pre-line text-[15px] sm:text-base">
            {profile.consultation_method}
          </p>
        </div>
      </div>
    </section>
  )
}
