import { Certification } from '@/types'
import Image from 'next/image'
import { format } from 'date-fns'
import { ko } from 'date-fns/locale/ko'

interface CertificationSectionProps {
  certifications: Certification[]
}

export default function CertificationSection({ certifications }: CertificationSectionProps) {
  if (certifications.length === 0) return null

  const formatDate = (dateString: string) => {
    return format(new Date(dateString), 'yyyy년 MM월 dd일', { locale: ko })
  }

  return (
    <section className="py-16 px-6 bg-slate-50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold mb-10 text-slate-800">자격증</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certifications.map((cert) => (
            <div
              key={cert.id}
              className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 hover:shadow-md transition-shadow"
            >
              {cert.image_url && (
                <div className="relative w-full h-32 mb-4 rounded-lg overflow-hidden">
                  <Image
                    src={cert.image_url}
                    alt={cert.name}
                    fill
                    className="object-contain"
                  />
                </div>
              )}
              <h3 className="text-lg font-semibold text-slate-800 mb-2">{cert.name}</h3>
              {cert.issuer && (
                <p className="text-sm text-slate-600 mb-1">발급기관: {cert.issuer}</p>
              )}
              {cert.issue_date && (
                <p className="text-sm text-slate-600 mb-1">
                  발급일: {formatDate(cert.issue_date)}
                </p>
              )}
              {cert.expiry_date && (
                <p className="text-sm text-slate-600">
                  유효기간: {formatDate(cert.expiry_date)}
                </p>
              )}
              {cert.certificate_number && (
                <p className="text-xs text-slate-500 mt-2">
                  번호: {cert.certificate_number}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
