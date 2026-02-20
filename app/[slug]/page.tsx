import { notFound } from 'next/navigation'
import { getProfileBySlug } from '@/lib/profile-data'
import HeroSection from '@/components/sections/HeroSection'
import CareerSection from '@/components/sections/CareerSection'
import CertificationSection from '@/components/sections/CertificationSection'
import CasesSection from '@/components/sections/CasesSection'
import ReviewsSection from '@/components/sections/ReviewsSection'
import ConsultationMethodSection from '@/components/sections/ConsultationMethodSection'
import CTASection from '@/components/sections/CTASection'
import Header from '@/components/Header'
import type { Metadata } from 'next'

interface PageProps {
  params: {
    slug: string
  }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const slug = decodeURIComponent(params.slug)
  const data = await getProfileBySlug(slug)

  if (!data) {
    return {
      title: '프로필을 찾을 수 없습니다',
    }
  }

  const { profile } = data
  return {
    title: `${profile.name} - 보험설계사 신뢰 페이지`,
    description: profile.introduction || `${profile.name} 보험설계사의 신뢰 페이지입니다.`,
    openGraph: {
      title: `${profile.name} - 보험설계사`,
      description: profile.introduction || '',
      type: 'website',
    },
  }
}

export default async function ProfilePage({ params }: PageProps) {
  const slug = decodeURIComponent(params.slug)
  const data = await getProfileBySlug(slug)

  if (!data) {
    notFound()
  }

  const { profile, certifications, careers, cases, reviews } = data

  return (
    <main className="min-h-screen bg-slate-50">
      <Header profile={profile} />
      <HeroSection profile={profile} />
      <CareerSection careers={careers} />
      <CertificationSection certifications={certifications} />
      <CasesSection cases={cases} />
      <ReviewsSection reviews={reviews} />
      <ConsultationMethodSection profile={profile} />
      <CTASection profile={profile} />
    </main>
  )
}
