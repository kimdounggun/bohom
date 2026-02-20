import type { Profile, Certification, Career, Case, Review } from '@/types'

export const SAMPLE_PROFILE: Profile = {
  id: '00000000-0000-0000-0000-000000000001',
  slug: '이민성',
  name: '이민성',
  headline_sub: '보험 잘못 들면',
  headline_main: '10년 뒤 수천만 원 차이 납니다.',
  headline:
    '보험 잘못 들면, 10년 뒤 최소 수천만 원 차이 납니다.\n저는 보험을 \'파는 사람\'이 아니라 불필요한 보험을 \'지워주는 사람\'입니다.',
  title: '보험 리모델링 전문 · CFP',
  stats_line: '누적 상담 1,200+ · 평균 보험료 31% 절감',
  hero_stats: [
    { value: '1,247건', label: '누적 상담', icon: '👥' },
    { value: '평균 31% 절감', label: '보험료 절감률', icon: '💸' },
    { value: '94% 제거', label: '불필요 특약', icon: '✂️' },
  ],
  process_steps: [
    '현재 보험 진단',
    '불필요 특약 정리',
    '꼭 필요한 보장만 재설계',
  ],
  profile_image_url: '/profile.png',
  phone: '010-1234-5678',
  email: 'lee@example.com',
  kakao_channel_url: 'https://pf.kakao.com/_abc123',
  introduction: '보험을 파는 사람이 아니라, 보험을 줄여주는 사람입니다.',
  cta_text: '내 보험, 손해 보는지 바로 확인',
  consultation_method:
    '📞 전화 상담: 평일 오전 9시 ~ 오후 6시\n💬 카카오톡 상담: 24시간 가능 (응답은 평일 기준)\n🏢 방문 상담: 사전 예약 후 가능\n\n상담은 무료이며, 고객님의 상황에 맞는 최적의 보험을 제안해드립니다.',
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
}

export const SAMPLE_CERTIFICATIONS: Certification[] = [
  {
    id: '1',
    profile_id: SAMPLE_PROFILE.id,
    name: 'CFP (공인재무설계사)',
    issuer: '한국FP협회',
    issue_date: '2015-03-15',
    certificate_number: 'CFP-2015-12345',
    created_at: new Date().toISOString(),
  },
  {
    id: '2',
    profile_id: SAMPLE_PROFILE.id,
    name: '손해보험설계사',
    issuer: '손해보험협회',
    issue_date: '2010-05-20',
    certificate_number: '손설-2010-67890',
    created_at: new Date().toISOString(),
  },
  {
    id: '3',
    profile_id: SAMPLE_PROFILE.id,
    name: '생명보험설계사',
    issuer: '생명보험협회',
    issue_date: '2010-05-20',
    certificate_number: '생설-2010-67890',
    created_at: new Date().toISOString(),
  },
]

export const SAMPLE_CAREERS: Career[] = [
  {
    id: '1',
    profile_id: SAMPLE_PROFILE.id,
    company_name: '삼성생명보험',
    position: '보험설계사',
    start_date: '2010-06-01',
    end_date: undefined,
    description: '생명보험, 건강보험, 연금보험 전문 상담 및 설계',
    created_at: new Date().toISOString(),
  },
  {
    id: '2',
    profile_id: SAMPLE_PROFILE.id,
    company_name: '한국FP협회',
    position: 'CFP 강사',
    start_date: '2018-01-01',
    end_date: undefined,
    description: '재무설계 교육 및 강의',
    created_at: new Date().toISOString(),
  },
  {
    id: '3',
    profile_id: SAMPLE_PROFILE.id,
    company_name: 'ABC손해보험',
    position: '보험설계사',
    start_date: '2008-03-01',
    end_date: '2010-05-31',
    description: '손해보험 전문 상담',
    created_at: new Date().toISOString(),
  },
]

export const SAMPLE_CASES: Case[] = [
  {
    id: '1',
    profile_id: SAMPLE_PROFILE.id,
    title: '30대 직장인 맞춤형 종신보험 설계',
    category: '생명보험',
    description:
      '30대 직장인 고객님께 자녀 교육비와 주택 마련을 고려한 종신보험을 설계했습니다. 월 보험료 부담을 최소화하면서도 필요한 보장을 충분히 확보할 수 있도록 구성했습니다.',
    client_age_range: '30대',
    coverage_amount: '사망보험금 3억원',
    premium_amount: '월 15만원',
    result: '고객님의 만족도가 높아 추가로 건강보험도 가입하셨습니다.',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '2',
    profile_id: SAMPLE_PROFILE.id,
    title: '40대 자영업자 손해보험 통합 설계',
    category: '손해보험',
    description:
      '40대 자영업자 고객님의 사업장과 차량, 개인 배상책임을 통합 관리할 수 있는 손해보험 패키지를 설계했습니다.',
    client_age_range: '40대',
    coverage_amount: '배상책임 5억원',
    premium_amount: '연 120만원',
    result: '사업 확장에 맞춰 보장 범위를 조정하며 지속적으로 관리 중입니다.',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '3',
    profile_id: SAMPLE_PROFILE.id,
    title: '50대 부부 연금보험 설계',
    category: '연금보험',
    description:
      '50대 부부 고객님의 은퇴 후 생활을 대비한 연금보험을 설계했습니다. 기존 보험과의 중복을 피하고, 세제 혜택을 최대한 활용할 수 있도록 구성했습니다.',
    client_age_range: '50대',
    coverage_amount: '월 연금 200만원',
    premium_amount: '월 30만원',
    result: '은퇴 후 안정적인 생활을 위한 기반이 마련되었습니다.',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
]

export const SAMPLE_REVIEWS: Review[] = [
  {
    id: '1',
    profile_id: SAMPLE_PROFILE.id,
    client_name: '이영희',
    client_age_range: '30대',
    rating: 5,
    content:
      '친절하고 전문적인 상담으로 저에게 딱 맞는 보험을 찾아주셨어요. 복잡한 보험 상품을 쉽게 설명해주셔서 이해하기 쉬웠습니다. 추천합니다!',
    is_verified: true,
    created_at: new Date().toISOString(),
  },
  {
    id: '2',
    profile_id: SAMPLE_PROFILE.id,
    client_name: '박민수',
    client_age_range: '40대',
    rating: 5,
    content:
      '사업을 하다 보니 보험이 복잡했는데, 한 번에 정리해주시고 최적의 보험을 추천해주셨어요. 사후 관리도 꼼꼼하셔서 믿고 맡길 수 있습니다.',
    is_verified: true,
    created_at: new Date().toISOString(),
  },
  {
    id: '3',
    profile_id: SAMPLE_PROFILE.id,
    client_name: '최지은',
    client_age_range: '30대',
    rating: 5,
    content:
      '처음 보험을 가입하는데 걱정이 많았는데, 차근차근 설명해주시고 부담 없는 금액으로 설계해주셔서 감사합니다. 주변 지인들에게도 추천드리고 있어요!',
    is_verified: true,
    created_at: new Date().toISOString(),
  },
  {
    id: '4',
    profile_id: SAMPLE_PROFILE.id,
    client_name: '정호영',
    client_age_range: '50대',
    rating: 5,
    content:
      '은퇴 준비를 위해 상담받았는데, 저희 부부의 상황을 정확히 파악하시고 맞춤형 연금보험을 설계해주셨어요. 전문성이 느껴집니다.',
    is_verified: true,
    created_at: new Date().toISOString(),
  },
]
