import { Career } from '@/types'
import { format } from 'date-fns'
import { ko } from 'date-fns/locale/ko'

interface CareerSectionProps {
  careers: Career[]
}

export default function CareerSection({ careers }: CareerSectionProps) {
  if (careers.length === 0) return null

  const formatDate = (dateString: string) => {
    return format(new Date(dateString), 'yyyy년 MM월', { locale: ko })
  }

  return (
    <section id="career" className="py-12 px-4 sm:py-16 sm:px-6 bg-slate-100 scroll-mt-16 sm:scroll-mt-20">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-xl sm:text-2xl font-bold mb-8 sm:mb-10 text-slate-800">경력</h2>
        <div className="space-y-6 sm:space-y-8">
          {careers.map((career) => (
            <div key={career.id} className="border-l-4 border-primary-500 pl-4 sm:pl-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                <h3 className="text-base sm:text-lg font-semibold text-slate-800">
                  {career.company_name}
                </h3>
                <span className="text-sm mt-1 md:mt-0 font-semibold text-primary-600">
                  {formatDate(career.start_date)}
                  {career.end_date ? ` ~ ${formatDate(career.end_date)}` : ' ~ 현재'}
                </span>
              </div>
              {career.position && (
                <p className="text-base text-primary-600 mb-1">{career.position}</p>
              )}
              {career.description && (
                <p className="text-sm text-slate-600 mt-2">{career.description}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
