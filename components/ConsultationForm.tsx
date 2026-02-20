'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

const consultationSchema = z.object({
  name: z.string().min(2, '이름을 입력해주세요'),
  phone: z.string().min(10, '올바른 전화번호를 입력해주세요'),
  email: z.string().email('올바른 이메일을 입력해주세요').optional().or(z.literal('')),
  preferred_contact_method: z.string().optional(),
  consultation_type: z.string().optional(),
  message: z.string().optional(),
})

type ConsultationFormData = z.infer<typeof consultationSchema>

interface ConsultationFormProps {
  profileId: string
  onClose?: () => void
  onSuccess?: () => void
  embedded?: boolean
}

export default function ConsultationForm({
  profileId,
  onClose,
  onSuccess,
  embedded = false,
}: ConsultationFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ConsultationFormData>({
    resolver: zodResolver(consultationSchema),
  })

  const onSubmit = async (data: ConsultationFormData) => {
    setIsSubmitting(true)
    try {
      const response = await fetch('/api/consultations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...data,
          profile_id: profileId,
        }),
      })

      if (!response.ok) {
        throw new Error('상담 신청에 실패했습니다')
      }

      alert('상담 신청이 완료되었습니다. 빠른 시일 내에 연락드리겠습니다.')
      onSuccess?.()
    } catch (error) {
      alert('오류가 발생했습니다. 다시 시도해주세요.')
      console.error(error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="bg-white rounded-xl p-4 sm:p-6 border border-slate-200 shadow-sm">
      {!embedded && (
        <div className="flex items-center justify-between mb-5 sm:mb-6">
          <h3 className="text-lg sm:text-xl font-bold text-slate-800">상담 신청</h3>
          <button
            onClick={onClose}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center text-slate-500 hover:text-slate-700 text-2xl leading-none transition-colors -mr-2"
            aria-label="닫기"
          >
            ×
          </button>
        </div>
      )}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">
            이름 <span className="text-red-500">*</span>
          </label>
          <input
            {...register('name')}
            type="text"
            id="name"
            className="w-full min-h-[48px] px-4 py-3 text-base bg-slate-50 border border-slate-200 rounded-lg text-slate-800 placeholder-slate-400 focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            placeholder="홍길동"
          />
          {errors.name && (
            <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-1">
            전화번호 <span className="text-red-500">*</span>
          </label>
          <input
            {...register('phone')}
            type="tel"
            id="phone"
            className="w-full min-h-[48px] px-4 py-3 text-base bg-slate-50 border border-slate-200 rounded-lg text-slate-800 placeholder-slate-400 focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            placeholder="010-1234-5678"
          />
          {errors.phone && (
            <p className="mt-1 text-sm text-red-600">{errors.phone.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">
            이메일 (선택)
          </label>
          <input
            {...register('email')}
            type="email"
            id="email"
            className="w-full min-h-[48px] px-4 py-3 text-base bg-slate-50 border border-slate-200 rounded-lg text-slate-800 placeholder-slate-400 focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            placeholder="example@email.com"
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="preferred_contact_method"
            className="block text-sm font-medium text-slate-700 mb-1"
          >
            선호 연락 방법
          </label>
          <select
            {...register('preferred_contact_method')}
            id="preferred_contact_method"
            className="w-full min-h-[48px] px-4 py-3 text-base bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
          >
            <option value="">선택해주세요</option>
            <option value="phone">전화</option>
            <option value="kakao">카카오톡</option>
            <option value="email">이메일</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="consultation_type"
            className="block text-sm font-medium text-slate-700 mb-1"
          >
            상담 유형
          </label>
          <select
            {...register('consultation_type')}
            id="consultation_type"
            className="w-full min-h-[48px] px-4 py-3 text-base bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
          >
            <option value="">선택해주세요</option>
            <option value="life">생명보험</option>
            <option value="health">건강보험</option>
            <option value="property">손해보험</option>
            <option value="retirement">연금보험</option>
            <option value="other">기타</option>
          </select>
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1">
            문의 내용 (선택)
          </label>
          <textarea
            {...register('message')}
            id="message"
            rows={4}
            className="w-full min-h-[120px] px-4 py-3 text-base bg-slate-50 border border-slate-200 rounded-lg text-slate-800 placeholder-slate-400 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 resize-y"
            placeholder="상담하고 싶은 내용을 간단히 적어주세요"
          />
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          {!embedded && (
            <button
              type="button"
              onClick={onClose}
              className="flex-1 min-h-[48px] px-4 py-3 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors text-base font-medium"
            >
              취소
            </button>
          )}
          <button
            type="submit"
            disabled={isSubmitting}
            className={`min-h-[52px] py-4 px-6 sm:px-8 bg-primary-500 hover:bg-primary-600 text-white text-base sm:text-lg font-bold rounded-xl shadow-lg shadow-primary-500/30 hover:shadow-xl hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none ${embedded ? 'w-full' : 'flex-1'}`}
          >
            {isSubmitting ? '제출 중...' : '상담 신청하기'}
          </button>
        </div>
      </form>
    </div>
  )
}
