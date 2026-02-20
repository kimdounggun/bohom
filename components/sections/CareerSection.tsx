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
    <section className="py-16 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold mb-10 text-slate-800">경력</h2>
        <div className="space-y-8">
          {careers.map((career) => (
            <div key={career.id} className="border-l-4 border-primary-500 pl-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                <h3 className="text-lg font-semibold text-slate-800">
                  {career.company_name}
                </h3>
                <span className="text-sm text-slate-500 mt-1 md:mt-0">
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
