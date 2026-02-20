import { Case } from '@/types'

interface CasesSectionProps {
  cases: Case[]
}

export default function CasesSection({ cases }: CasesSectionProps) {
  if (cases.length === 0) return null

  return (
    <section className="py-16 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold mb-10 text-slate-800">처리 사례</h2>
        <div className="space-y-6">
          {cases.map((caseItem) => (
            <div
              key={caseItem.id}
              className="bg-slate-50 rounded-xl p-6 border border-slate-200 hover:border-primary-200 transition-colors"
            >
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-xl font-semibold text-slate-800">
                  {caseItem.title}
                </h3>
                {caseItem.category && (
                  <span className="px-3 py-1 bg-primary-100 text-primary-700 text-xs rounded-full font-medium">
                    {caseItem.category}
                  </span>
                )}
              </div>
              <p className="text-slate-600 mb-4 leading-relaxed">{caseItem.description}</p>
              <div className="grid grid-cols-2 gap-4 text-sm">
                {caseItem.client_age_range && (
                  <div>
                    <span className="text-slate-500">고객 연령대:</span>{' '}
                    <span className="text-slate-800 font-medium">
                      {caseItem.client_age_range}
                    </span>
                  </div>
                )}
                {caseItem.coverage_amount && (
                  <div>
                    <span className="text-slate-500">보장 금액:</span>{' '}
                    <span className="text-slate-800 font-medium">
                      {caseItem.coverage_amount}
                    </span>
                  </div>
                )}
                {caseItem.premium_amount && (
                  <div>
                    <span className="text-slate-500">보험료:</span>{' '}
                    <span className="text-slate-800 font-medium">
                      {caseItem.premium_amount}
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
