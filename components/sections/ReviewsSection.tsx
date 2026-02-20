import { Review } from '@/types'
import { format } from 'date-fns'
import { ko } from 'date-fns/locale/ko'

interface ReviewsSectionProps {
  reviews: Review[]
}

export default function ReviewsSection({ reviews }: ReviewsSectionProps) {
  if (reviews.length === 0) return null

  const formatDate = (dateString: string) => {
    return format(new Date(dateString), 'yyyy년 MM월 dd일', { locale: ko })
  }

  return (
    <section className="py-16 px-6 bg-slate-50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold mb-10 text-slate-800">고객 후기</h2>
        <div className="space-y-6">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="bg-white rounded-xl p-6 shadow-sm border border-slate-200"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-slate-800">{review.client_name}</h3>
                    {review.is_verified && (
                      <span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 text-xs rounded font-medium">
                        검증됨
                      </span>
                    )}
                  </div>
                  {review.client_age_range && (
                    <p className="text-sm text-slate-500">{review.client_age_range}</p>
                  )}
                </div>
                {review.rating && (
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <span
                        key={i}
                        className={`text-lg ${
                          i < review.rating! ? 'text-amber-400' : 'text-slate-200'
                        }`}
                      >
                        ★
                      </span>
                    ))}
                  </div>
                )}
              </div>
              <p className="text-slate-600 leading-relaxed mb-2">{review.content}</p>
              <p className="text-xs text-slate-400">{formatDate(review.created_at)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
