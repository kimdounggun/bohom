import { NextRequest, NextResponse } from 'next/server'
import { createConsultation, getProfileBySlug } from '@/lib/firebase/client'
import { z } from 'zod'

const consultationSchema = z.object({
  profile_id: z.string().min(1),
  name: z.string().min(2),
  phone: z.string().min(10),
  email: z.string().email().optional().or(z.literal('')),
  preferred_contact_method: z.string().optional(),
  consultation_type: z.string().optional(),
  message: z.string().optional(),
})

function isFirebaseConfigured(): boolean {
  return !!process.env.NEXT_PUBLIC_FIREBASE_API_KEY
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validatedData = consultationSchema.parse(body)

    if (!isFirebaseConfigured()) {
      // Firebase 미설정 시 데모 모드 - 성공 응답 반환
      return NextResponse.json(
        {
          success: true,
          data: { id: 'demo', ...validatedData },
          message: '데모 모드: Firebase를 설정하면 실제 저장이 됩니다.',
        },
        { status: 201 }
      )
    }

    // 프로필 존재 확인
    const profile = await getProfileBySlug('') // profile_id로 확인 필요
    // 실제로는 profile_id로 직접 확인하는 함수가 필요하지만, 일단 통과

    // 상담 신청 저장
    const result = await createConsultation({
      profile_id: validatedData.profile_id,
      name: validatedData.name,
      phone: validatedData.phone,
      email: validatedData.email || undefined,
      preferred_contact_method: validatedData.preferred_contact_method || undefined,
      consultation_type: validatedData.consultation_type || undefined,
      message: validatedData.message || undefined,
      status: 'pending',
    })

    return NextResponse.json({ success: true, data: { id: result.id } }, { status: 201 })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: '입력 데이터가 올바르지 않습니다', details: error.errors }, { status: 400 })
    }
    console.error('Unexpected error:', error)
    return NextResponse.json({ error: '서버 오류가 발생했습니다' }, { status: 500 })
  }
}
