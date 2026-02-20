import type { Profile, Certification, Career, Case, Review } from '@/types'
import { getProfileBySlug as getFirebaseProfile } from '@/lib/firebase/client'
import {
  SAMPLE_PROFILE,
  SAMPLE_CERTIFICATIONS,
  SAMPLE_CAREERS,
  SAMPLE_CASES,
  SAMPLE_REVIEWS,
} from './sample-data'

function isFirebaseConfigured(): boolean {
  return !!process.env.NEXT_PUBLIC_FIREBASE_API_KEY
}

export interface ProfileData {
  profile: Profile
  certifications: Certification[]
  careers: Career[]
  cases: Case[]
  reviews: Review[]
}

export async function getProfileBySlug(slug: string): Promise<ProfileData | null> {
  const decodedSlug = decodeURIComponent(slug)
  
  if (isFirebaseConfigured()) {
    try {
      const data = await getFirebaseProfile(decodedSlug)
      if (data) {
        return data
      }
    } catch (error) {
      console.error('Firebase error:', error)
      // Firebase 오류 시 샘플 데이터로 폴백
    }
  }

  // Firebase 미설정 또는 오류 시 샘플 데이터 반환
  if (decodedSlug === '이민성') {
    return {
      profile: SAMPLE_PROFILE,
      certifications: SAMPLE_CERTIFICATIONS,
      careers: SAMPLE_CAREERS,
      cases: SAMPLE_CASES,
      reviews: SAMPLE_REVIEWS,
    }
  }

  return null
}
