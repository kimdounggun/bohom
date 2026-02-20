import { Case } from '@/types'

interface CasesSectionProps {
  cases: Case[]
}

export default function CasesSection({ cases }: CasesSectionProps) {
  if (cases.length === 0) return null

  return (
    <section id="cases" className="py-12 px-4 sm:py-16 sm:px-6 bg-slate-100 scroll-mt-16 sm:scroll-mt-20">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-xl sm:text-2xl font-bold mb-8 sm:mb-10 text-slate-800">처리 사례</h2>
        <div className="space-y-4 sm:space-y-6">
          {cases.map((caseItem) => (
            <div
              key={caseItem.id}
              className="bg-white rounded-xl p-4 sm:p-6 border border-slate-200 hover:border-primary-200 transition-colors shadow-sm"
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3 sm:mb-4">
                <h3 className="text-lg sm:text-xl font-semibold text-slate-800">
                  {caseItem.title}
                </h3>
                {caseItem.category && (
                  <span className="px-3 py-1 bg-primary-100 text-primary-700 text-xs rounded-full font-medium">
                    {caseItem.category}
                  </span>
                )}
              </div>
              <p className="text-slate-600 mb-3 sm:mb-4 leading-relaxed text-[15px] sm:text-base">{caseItem.description}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-sm">
                {caseItem.client_age_range && (
                  <div className="flex items-center gap-2">
                    <span className="text-slate-500 shrink-0" aria-hidden>
                      <svg className="w-5 h-5 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </span>
                    <span><span className="text-slate-500">고객 연령대</span>{' '}
                      <span className="text-slate-800 font-bold text-primary-600">{caseItem.client_age_range}</span>
                    </span>
                  </div>
                )}
                {caseItem.coverage_amount && (
                  <div className="flex items-center gap-2">
                    <span className="text-slate-500 shrink-0" aria-hidden>
                      <svg className="w-5 h-5 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    </span>
                    <span><span className="text-slate-500">보장 금액</span>{' '}
                      <span className="text-slate-800 font-bold text-primary-600">{caseItem.coverage_amount}</span>
                    </span>
                  </div>
                )}
                {caseItem.premium_amount && (
                  <div className="flex items-center gap-2">
                    <span className="text-slate-500 shrink-0" aria-hidden>
                      <svg className="w-5 h-5 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </span>
                    <span><span className="text-slate-500">보험료</span>{' '}
                      <span className="text-slate-800 font-bold text-primary-600">{caseItem.premium_amount}</span>
                    </span>
                  </div>
                )}
              </div>
              {caseItem.result && (
                <div className="mt-4 pt-4 border-t border-slate-200">
                  <p className="text-sm text-slate-600">
                    <span className="font-semibold text-slate-700">처리 결과:</span>{' '}
                    {caseItem.result}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
