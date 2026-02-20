import { NextResponse } from 'next/server'
import { getFirstProfile } from '@/lib/firebase/client'
import { getProfileBySlug } from '@/lib/profile-data'

export async function GET() {
  try {
    // Firebase에서 첫 번째 프로필 가져오기 또는 샘플 데이터
    let data
    if (process.env.NEXT_PUBLIC_FIREBASE_API_KEY) {
      const firebaseData = await getFirstProfile()
      if (firebaseData) {
        return NextResponse.json({
          profile: firebaseData.profile,
          cases: firebaseData.cases,
          reviews: firebaseData.reviews,
        })
      }
    }
    
    // Firebase 미설정 또는 데이터 없음 시 샘플 데이터
    data = await getProfileBySlug('이민성')
    if (!data) {
      return NextResponse.json(
        { error: '프로필을 찾을 수 없습니다' },
        { status: 404 }
      )
    }
    return NextResponse.json({
      profile: data.profile,
      cases: data.cases,
      reviews: data.reviews,
    })
  } catch (error) {
    console.error('Admin data error:', error)
    return NextResponse.json(
      { error: '데이터를 불러오는데 실패했습니다' },
      { status: 500 }
    )
  }
}
