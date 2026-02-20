'use client'

import { useState, useEffect } from 'react'
import type { Profile, Case, Review } from '@/types'
import {
  updateProfile,
  createCase,
  updateCase,
  deleteCase,
  createReview,
  updateReview,
  deleteReview,
} from '@/lib/firebase/client'

function isFirebaseConfigured(): boolean {
  return !!process.env.NEXT_PUBLIC_FIREBASE_API_KEY
}

export default function AdminPage() {
  const [profile, setProfile] = useState<Profile | null>(null)
  const [cases, setCases] = useState<Case[]>([])
  const [reviews, setReviews] = useState<Review[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<'profile' | 'cases' | 'reviews'>('profile')
  const isDemoMode = !isFirebaseConfigured()

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      const res = await fetch('/api/admin/data')
      const data = await res.json()
      if (data.profile) {
        setProfile(data.profile)
        setCases(data.cases || [])
        setReviews(data.reviews || [])
      }
    } catch (error) {
      console.error('Error loading data:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">로딩 중...</p>
      </div>
    )
  }

  if (!profile) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">프로필을 찾을 수 없습니다</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8 text-gray-900">관리자 페이지</h1>

        {isDemoMode && (
          <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-lg text-amber-800">
            <p className="font-medium">데모 모드</p>
            <p className="text-sm mt-1">
              .env.local에 Firebase를 설정하면 프로필/처리사례/후기 수정·저장이 가능합니다.
            </p>
          </div>
        )}

        {/* 탭 네비게이션 */}
        <div className="flex gap-2 mb-6 border-b border-gray-200">
          <button
            onClick={() => setActiveTab('profile')}
            className={`px-4 py-2 font-medium ${
              activeTab === 'profile'
                ? 'text-primary-600 border-b-2 border-primary-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            프로필 관리
          </button>
          <button
            onClick={() => setActiveTab('cases')}
            className={`px-4 py-2 font-medium ${
              activeTab === 'cases'
                ? 'text-primary-600 border-b-2 border-primary-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            처리사례 ({cases.length})
          </button>
          <button
            onClick={() => setActiveTab('reviews')}
            className={`px-4 py-2 font-medium ${
              activeTab === 'reviews'
                ? 'text-primary-600 border-b-2 border-primary-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            고객 후기 ({reviews.length})
          </button>
        </div>

        {/* 프로필 관리 */}
        {activeTab === 'profile' && (
          <ProfileEditor profile={profile} onUpdate={loadData} isDemoMode={isDemoMode} />
        )}

        {/* 처리사례 관리 */}
        {activeTab === 'cases' && (
          <CasesManager profileId={profile.id} cases={cases} onUpdate={loadData} isDemoMode={isDemoMode} />
        )}

        {/* 고객 후기 관리 */}
        {activeTab === 'reviews' && (
          <ReviewsManager profileId={profile.id} reviews={reviews} onUpdate={loadData} isDemoMode={isDemoMode} />
        )}

        {/* 프로필 페이지 링크 */}
        <div className="mt-8 p-4 bg-blue-50 rounded-lg">
          <p className="text-sm text-gray-600 mb-2">프로필 페이지:</p>
          <a
            href={`/${encodeURIComponent(profile.slug)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary-600 hover:underline"
          >
            {typeof window !== 'undefined' ? `${window.location.origin}/${profile.slug}` : `/${profile.slug}`}
          </a>
        </div>
      </div>
    </div>
  )
}

// 프로필 편집 컴포넌트
function ProfileEditor({ profile, onUpdate, isDemoMode }: { profile: Profile; onUpdate: () => void; isDemoMode?: boolean }) {
  const [formData, setFormData] = useState(profile)
  const [saving, setSaving] = useState(false)

  const handleSave = async () => {
    if (isDemoMode) {
      alert('데모 모드에서는 저장할 수 없습니다. Firebase를 설정해주세요.')
      return
    }
    setSaving(true)
    try {
      await updateProfile(profile.id, formData)
      alert('프로필이 업데이트되었습니다')
      onUpdate()
    } catch (error) {
      alert('저장에 실패했습니다')
      console.error(error)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-xl font-bold mb-4">프로필 정보</h2>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">이름</label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">직책</label>
          <input
            type="text"
            value={formData.title || ''}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">전화번호</label>
          <input
            type="tel"
            value={formData.phone || ''}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">카카오톡 채널 URL</label>
          <input
            type="url"
            value={formData.kakao_channel_url || ''}
            onChange={(e) => setFormData({ ...formData, kakao_channel_url: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">자기소개</label>
          <textarea
            value={formData.introduction || ''}
            onChange={(e) => setFormData({ ...formData, introduction: e.target.value })}
            rows={4}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">상담 방식</label>
          <textarea
            value={formData.consultation_method || ''}
            onChange={(e) => setFormData({ ...formData, consultation_method: e.target.value })}
            rows={4}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg"
          />
        </div>
        <button
          onClick={handleSave}
          disabled={saving || isDemoMode}
          className="w-full bg-primary-600 text-white py-2 px-4 rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {saving ? '저장 중...' : isDemoMode ? '저장 (Firebase 설정 필요)' : '저장'}
        </button>
      </div>
    </div>
  )
}

// 처리사례 관리 컴포넌트
function CasesManager({
  profileId,
  cases,
  onUpdate,
  isDemoMode,
}: {
  profileId: string
  cases: Case[]
  onUpdate: () => void
  isDemoMode?: boolean
}) {
  const [showForm, setShowForm] = useState(false)
  const [editingCase, setEditingCase] = useState<Case | null>(null)

  const handleDelete = async (id: string) => {
    if (isDemoMode) {
      alert('데모 모드에서는 삭제할 수 없습니다.')
      return
    }
    if (!confirm('정말 삭제하시겠습니까?')) return
    try {
      await deleteCase(id)
      onUpdate()
    } catch (error) {
      alert('삭제에 실패했습니다')
    }
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">처리사례 관리</h2>
        <button
          onClick={() => {
            setEditingCase(null)
            setShowForm(true)
          }}
          disabled={isDemoMode}
          className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          + 추가
        </button>
      </div>
      {showForm && (
        <CaseForm
          profileId={profileId}
          caseData={editingCase}
          onClose={() => {
            setShowForm(false)
            setEditingCase(null)
          }}
          onSuccess={() => {
            setShowForm(false)
            setEditingCase(null)
            onUpdate()
          }}
          isDemoMode={isDemoMode}
        />
      )}
      <div className="space-y-4 mt-4">
        {cases.map((caseItem) => (
          <div key={caseItem.id} className="border border-gray-200 rounded-lg p-4">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h3 className="font-semibold">{caseItem.title}</h3>
                <p className="text-sm text-gray-600 mt-1">{caseItem.description}</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setEditingCase(caseItem)
                    setShowForm(true)
                  }}
                  disabled={isDemoMode}
                  className="text-primary-600 hover:text-primary-700 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  수정
                </button>
                <button
                  onClick={() => handleDelete(caseItem.id)}
                  disabled={isDemoMode}
                  className="text-red-600 hover:text-red-700 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  삭제
                </button>
              </div>
            </div>
          </div>
        ))}
        {cases.length === 0 && (
          <p className="text-gray-500 text-center py-8">처리사례가 없습니다</p>
        )}
      </div>
    </div>
  )
}

// 고객 후기 관리 컴포넌트
function ReviewsManager({
  profileId,
  reviews,
  onUpdate,
  isDemoMode,
}: {
  profileId: string
  reviews: Review[]
  onUpdate: () => void
  isDemoMode?: boolean
}) {
  const [showForm, setShowForm] = useState(false)
  const [editingReview, setEditingReview] = useState<Review | null>(null)

  const handleDelete = async (id: string) => {
    if (isDemoMode) {
      alert('데모 모드에서는 삭제할 수 없습니다.')
      return
    }
    if (!confirm('정말 삭제하시겠습니까?')) return
    try {
      await deleteReview(id)
      onUpdate()
    } catch (error) {
      alert('삭제에 실패했습니다')
    }
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">고객 후기 관리</h2>
        <button
          onClick={() => {
            setEditingReview(null)
            setShowForm(true)
          }}
          disabled={isDemoMode}
          className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          + 추가
        </button>
      </div>
      {showForm && (
        <ReviewForm
          profileId={profileId}
          reviewData={editingReview}
          onClose={() => {
            setShowForm(false)
            setEditingReview(null)
          }}
          onSuccess={() => {
            setShowForm(false)
            setEditingReview(null)
            onUpdate()
          }}
          isDemoMode={isDemoMode}
        />
      )}
      <div className="space-y-4 mt-4">
        {reviews.map((review) => (
          <div key={review.id} className="border border-gray-200 rounded-lg p-4">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold">{review.client_name}</h3>
                  {review.rating && (
                    <span className="text-yellow-400">
                      {'★'.repeat(review.rating)}
                      {'☆'.repeat(5 - review.rating)}
                    </span>
                  )}
                </div>
                <p className="text-sm text-gray-600">{review.content}</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setEditingReview(review)
                    setShowForm(true)
                  }}
                  disabled={isDemoMode}
                  className="text-primary-600 hover:text-primary-700 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  수정
                </button>
                <button
                  onClick={() => handleDelete(review.id)}
                  disabled={isDemoMode}
                  className="text-red-600 hover:text-red-700 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  삭제
                </button>
              </div>
            </div>
          </div>
        ))}
        {reviews.length === 0 && (
          <p className="text-gray-500 text-center py-8">고객 후기가 없습니다</p>
        )}
      </div>
    </div>
  )
}

// 처리사례 폼 컴포넌트
function CaseForm({
  profileId,
  caseData,
  onClose,
  onSuccess,
  isDemoMode,
}: {
  profileId: string
  caseData: Case | null
  onClose: () => void
  onSuccess: () => void
  isDemoMode?: boolean
}) {
  const [formData, setFormData] = useState({
    title: caseData?.title || '',
    category: caseData?.category || '',
    description: caseData?.description || '',
    client_age_range: caseData?.client_age_range || '',
    coverage_amount: caseData?.coverage_amount || '',
    premium_amount: caseData?.premium_amount || '',
    result: caseData?.result || '',
  })
  const [saving, setSaving] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (isDemoMode) {
      alert('데모 모드에서는 저장할 수 없습니다.')
      return
    }
    setSaving(true)
    try {
      if (caseData) {
        await updateCase(caseData.id, formData)
      } else {
        await createCase(profileId, formData)
      }
      onSuccess()
    } catch (error) {
      alert('저장에 실패했습니다')
      console.error(error)
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="border border-gray-200 rounded-lg p-4 mb-4">
      <h3 className="font-semibold mb-4">{caseData ? '처리사례 수정' : '처리사례 추가'}</h3>
      <div className="space-y-3">
        <input
          type="text"
          placeholder="제목"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          className="w-full px-3 py-2 border border-gray-300 rounded"
          required
        />
        <input
          type="text"
          placeholder="카테고리 (예: 생명보험)"
          value={formData.category}
          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
          className="w-full px-3 py-2 border border-gray-300 rounded"
        />
        <textarea
          placeholder="설명"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          rows={4}
          className="w-full px-3 py-2 border border-gray-300 rounded"
          required
        />
        <input
          type="text"
          placeholder="고객 연령대"
          value={formData.client_age_range}
          onChange={(e) => setFormData({ ...formData, client_age_range: e.target.value })}
          className="w-full px-3 py-2 border border-gray-300 rounded"
        />
        <input
          type="text"
          placeholder="보장 금액"
          value={formData.coverage_amount}
          onChange={(e) => setFormData({ ...formData, coverage_amount: e.target.value })}
          className="w-full px-3 py-2 border border-gray-300 rounded"
        />
        <input
          type="text"
          placeholder="보험료"
          value={formData.premium_amount}
          onChange={(e) => setFormData({ ...formData, premium_amount: e.target.value })}
          className="w-full px-3 py-2 border border-gray-300 rounded"
        />
        <textarea
          placeholder="처리 결과"
          value={formData.result}
          onChange={(e) => setFormData({ ...formData, result: e.target.value })}
          rows={2}
          className="w-full px-3 py-2 border border-gray-300 rounded"
        />
        <div className="flex gap-2">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 px-4 py-2 border border-gray-300 rounded"
          >
            취소
          </button>
          <button
            type="submit"
            disabled={saving || isDemoMode}
            className="flex-1 px-4 py-2 bg-primary-600 text-white rounded disabled:opacity-50"
          >
            {saving ? '저장 중...' : isDemoMode ? '저장 (Firebase 필요)' : '저장'}
          </button>
        </div>
      </div>
    </form>
  )
}

// 후기 폼 컴포넌트
function ReviewForm({
  profileId,
  reviewData,
  onClose,
  onSuccess,
  isDemoMode,
}: {
  profileId: string
  reviewData: Review | null
  onClose: () => void
  onSuccess: () => void
  isDemoMode?: boolean
}) {
  const [formData, setFormData] = useState({
    client_name: reviewData?.client_name || '',
    client_age_range: reviewData?.client_age_range || '',
    rating: reviewData?.rating || 5,
    content: reviewData?.content || '',
    is_verified: reviewData?.is_verified || false,
  })
  const [saving, setSaving] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (isDemoMode) {
      alert('데모 모드에서는 저장할 수 없습니다.')
      return
    }
    setSaving(true)
    try {
      if (reviewData) {
        await updateReview(reviewData.id, formData)
      } else {
        await createReview(profileId, formData)
      }
      onSuccess()
    } catch (error) {
      alert('저장에 실패했습니다')
      console.error(error)
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="border border-gray-200 rounded-lg p-4 mb-4">
      <h3 className="font-semibold mb-4">{reviewData ? '후기 수정' : '후기 추가'}</h3>
      <div className="space-y-3">
        <input
          type="text"
          placeholder="고객 이름"
          value={formData.client_name}
          onChange={(e) => setFormData({ ...formData, client_name: e.target.value })}
          className="w-full px-3 py-2 border border-gray-300 rounded"
          required
        />
        <input
          type="text"
          placeholder="연령대"
          value={formData.client_age_range}
          onChange={(e) => setFormData({ ...formData, client_age_range: e.target.value })}
          className="w-full px-3 py-2 border border-gray-300 rounded"
        />
        <div>
          <label className="block text-sm mb-1">평점</label>
          <select
            value={formData.rating}
            onChange={(e) => setFormData({ ...formData, rating: parseInt(e.target.value) })}
            className="w-full px-3 py-2 border border-gray-300 rounded"
          >
            {[5, 4, 3, 2, 1].map((r) => (
              <option key={r} value={r}>
                {r}점
              </option>
            ))}
          </select>
        </div>
        <textarea
          placeholder="후기 내용"
          value={formData.content}
          onChange={(e) => setFormData({ ...formData, content: e.target.value })}
          rows={4}
          className="w-full px-3 py-2 border border-gray-300 rounded"
          required
        />
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={formData.is_verified}
            onChange={(e) => setFormData({ ...formData, is_verified: e.target.checked })}
          />
          <span className="text-sm">검증된 후기</span>
        </label>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 px-4 py-2 border border-gray-300 rounded"
          >
            취소
          </button>
          <button
            type="submit"
            disabled={saving || isDemoMode}
            className="flex-1 px-4 py-2 bg-primary-600 text-white rounded disabled:opacity-50"
          >
            {saving ? '저장 중...' : isDemoMode ? '저장 (Firebase 필요)' : '저장'}
          </button>
        </div>
      </div>
    </form>
  )
}
