import { Profile } from '@/types'

interface ConsultationMethodSectionProps {
  profile: Profile
}

export default function ConsultationMethodSection({ profile }: ConsultationMethodSectionProps) {
  if (!profile.consultation_method) return null

  return (
    <section className="py-16 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold mb-6 text-slate-800">상담 방식</h2>
        <div className="bg-primary-50 rounded-xl p-6 border border-primary-100">
          <p className="text-slate-700 leading-relaxed whitespace-pre-line">
            {profile.consultation_method}
          </p>
        </div>
      </div>
    </section>
  )
}
