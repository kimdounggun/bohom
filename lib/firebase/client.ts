import { db } from './config'
import { collection, doc, getDocs, query, where, addDoc, updateDoc, deleteDoc, limit } from 'firebase/firestore'
import type { Profile, Certification, Career, Case, Review, Consultation } from '@/types'

// Firestore 컬렉션 이름
const COLLECTIONS = {
  profiles: 'profiles',
  certifications: 'certifications',
  careers: 'careers',
  cases: 'cases',
  reviews: 'reviews',
  consultations: 'consultations',
} as const

export async function getProfileBySlug(slug: string) {
  try {
    const profilesRef = collection(db, COLLECTIONS.profiles)
    const q = query(profilesRef, where('slug', '==', slug), limit(1))
    const snapshot = await getDocs(q)
    
    if (snapshot.empty) {
      return null
    }

    const profileDoc = snapshot.docs[0]
    const profile = { id: profileDoc.id, ...profileDoc.data() } as Profile

    // 관련 데이터 가져오기
    const [certifications, careers, cases, reviews] = await Promise.all([
      getCertifications(profile.id),
      getCareers(profile.id),
      getCases(profile.id),
      getReviews(profile.id),
    ])

    return {
      profile,
      certifications,
      careers,
      cases,
      reviews,
    }
  } catch (error) {
    console.error('Error getting profile:', error)
    return null
  }
}

async function getCertifications(profileId: string): Promise<Certification[]> {
  try {
    const certsRef = collection(db, COLLECTIONS.certifications)
    const q = query(certsRef, where('profile_id', '==', profileId))
    const snapshot = await getDocs(q)
    const certs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Certification))
    // 클라이언트 사이드 정렬 (orderBy는 인덱스 필요)
    return certs.sort((a, b) => {
      if (!a.issue_date || !b.issue_date) return 0
      return b.issue_date.localeCompare(a.issue_date)
    })
  } catch (error) {
    console.error('Error getting certifications:', error)
    return []
  }
}

async function getCareers(profileId: string): Promise<Career[]> {
  try {
    const careersRef = collection(db, COLLECTIONS.careers)
    const q = query(careersRef, where('profile_id', '==', profileId))
    const snapshot = await getDocs(q)
    const careers = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Career))
    // 클라이언트 사이드 정렬
    return careers.sort((a, b) => {
      if (!a.start_date || !b.start_date) return 0
      return b.start_date.localeCompare(a.start_date)
    })
  } catch (error) {
    console.error('Error getting careers:', error)
    return []
  }
}

async function getCases(profileId: string): Promise<Case[]> {
  try {
    const casesRef = collection(db, COLLECTIONS.cases)
    const q = query(casesRef, where('profile_id', '==', profileId))
    const snapshot = await getDocs(q)
    const cases = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Case))
    // 클라이언트 사이드 정렬
    return cases.sort((a, b) => {
      if (!a.created_at || !b.created_at) return 0
      return b.created_at.localeCompare(a.created_at)
    })
  } catch (error) {
    console.error('Error getting cases:', error)
    return []
  }
}

async function getReviews(profileId: string): Promise<Review[]> {
  try {
    const reviewsRef = collection(db, COLLECTIONS.reviews)
    const q = query(reviewsRef, where('profile_id', '==', profileId))
    const snapshot = await getDocs(q)
    const reviews = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Review))
    // 클라이언트 사이드 정렬
    return reviews.sort((a, b) => {
      if (!a.created_at || !b.created_at) return 0
      return b.created_at.localeCompare(a.created_at)
    })
  } catch (error) {
    console.error('Error getting reviews:', error)
    return []
  }
}

export async function createConsultation(data: Omit<Consultation, 'id' | 'created_at'>) {
  try {
    const consultationsRef = collection(db, COLLECTIONS.consultations)
    const docRef = await addDoc(consultationsRef, {
      ...data,
      status: 'pending',
      created_at: new Date().toISOString(),
    })
    return { id: docRef.id, success: true }
  } catch (error) {
    console.error('Error creating consultation:', error)
    throw error
  }
}

export async function updateProfile(profileId: string, data: Partial<Profile>) {
  try {
    const profileRef = doc(db, COLLECTIONS.profiles, profileId)
    await updateDoc(profileRef, {
      ...data,
      updated_at: new Date().toISOString(),
    })
    return { success: true }
  } catch (error) {
    console.error('Error updating profile:', error)
    throw error
  }
}

export async function createCase(profileId: string, data: Omit<Case, 'id' | 'profile_id' | 'created_at' | 'updated_at'>) {
  try {
    const casesRef = collection(db, COLLECTIONS.cases)
    const docRef = await addDoc(casesRef, {
      ...data,
      profile_id: profileId,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    })
    return { id: docRef.id, success: true }
  } catch (error) {
    console.error('Error creating case:', error)
    throw error
  }
}

export async function updateCase(caseId: string, data: Partial<Case>) {
  try {
    const caseRef = doc(db, COLLECTIONS.cases, caseId)
    await updateDoc(caseRef, {
      ...data,
      updated_at: new Date().toISOString(),
    })
    return { success: true }
  } catch (error) {
    console.error('Error updating case:', error)
    throw error
  }
}

export async function deleteCase(caseId: string) {
  try {
    const caseRef = doc(db, COLLECTIONS.cases, caseId)
    await deleteDoc(caseRef)
    return { success: true }
  } catch (error) {
    console.error('Error deleting case:', error)
    throw error
  }
}

export async function createReview(profileId: string, data: Omit<Review, 'id' | 'profile_id' | 'created_at'>) {
  try {
    const reviewsRef = collection(db, COLLECTIONS.reviews)
    const docRef = await addDoc(reviewsRef, {
      ...data,
      profile_id: profileId,
      created_at: new Date().toISOString(),
    })
    return { id: docRef.id, success: true }
  } catch (error) {
    console.error('Error creating review:', error)
    throw error
  }
}

export async function updateReview(reviewId: string, data: Partial<Review>) {
  try {
    const reviewRef = doc(db, COLLECTIONS.reviews, reviewId)
    await updateDoc(reviewRef, data)
    return { success: true }
  } catch (error) {
    console.error('Error updating review:', error)
    throw error
  }
}

export async function deleteReview(reviewId: string) {
  try {
    const reviewRef = doc(db, COLLECTIONS.reviews, reviewId)
    await deleteDoc(reviewRef)
    return { success: true }
  } catch (error) {
    console.error('Error deleting review:', error)
    throw error
  }
}

export async function getFirstProfile() {
  try {
    const profilesRef = collection(db, COLLECTIONS.profiles)
    const q = query(profilesRef, limit(1))
    const snapshot = await getDocs(q)
    
    if (snapshot.empty) {
      return null
    }

    const profileDoc = snapshot.docs[0]
    const profile = { id: profileDoc.id, ...profileDoc.data() } as Profile

    const [cases, reviews] = await Promise.all([
      getCases(profile.id),
      getReviews(profile.id),
    ])

    return {
      profile,
      cases,
      reviews,
    }
  } catch (error) {
    console.error('Error getting first profile:', error)
    return null
  }
}
