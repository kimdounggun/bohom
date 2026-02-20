/** 히어로 성과 요약 카드 (숫자로 신뢰 전달) */
export interface HeroStat {
  value: string
  label: string
  /** 이모지 아이콘 (예: 👥 💸 ✂️) */
  icon?: string
}

export interface Profile {
  id: string
  slug: string
  name: string
  /** 메인 카피 서브 (작게, 첫 줄) */
  headline_sub?: string
  /** 메인 카피 본문 (크게 Bold, 두 번째 줄) */
  headline_main?: string
  /** 레거시: 결과가 보이는 메인 카피 (headline_sub/main 없을 때 사용) */
  headline?: string
  /** 직함/포지션 (예: 보험 리모델링 전문 · CFP) */
  title?: string
  /** 상담 프로세스 3단 요약 (예: 현재 보험 진단 → 불필요 특약 정리 → ...) */
  process_steps?: string[]
  /** 이름·직함 아래 한 줄 숫자 요약 (예: 누적 상담 1,200+ / 평균 보험료 31% 절감) */
  stats_line?: string
  /** 첫 화면 성과 카드 3개 */
  hero_stats?: HeroStat[]
  phone?: string
  email?: string
  kakao_channel_url?: string
  profile_image_url?: string
  /** 슬로건/한 줄 소개 (예: 보험을 파는 사람이 아니라, 줄여주는 사람입니다) */
  introduction?: string
  consultation_method?: string
  /** 메인 CTA 버튼 문구 (예: 내 보험, 손해 보는지 바로 확인) */
  cta_text?: string
  created_at: string
  updated_at: string
}

export interface Certification {
  id: string
  profile_id: string
  name: string
  issuer?: string
  issue_date?: string
  expiry_date?: string
  certificate_number?: string
  image_url?: string
  created_at: string
}

export interface Career {
  id: string
  profile_id: string
  company_name: string
  position?: string
  start_date: string
  end_date?: string
  description?: string
  created_at: string
}

export interface Case {
  id: string
  profile_id: string
  title: string
  category?: string
  description: string
  client_age_range?: string
  coverage_amount?: string
  premium_amount?: string
  result?: string
  created_at: string
  updated_at: string
}

export interface Review {
  id: string
  profile_id: string
  client_name: string
  client_age_range?: string
  rating?: number
  content: string
  is_verified?: boolean
  created_at: string
}

export interface Consultation {
  id: string
  profile_id: string
  name: string
  phone: string
  email?: string
  preferred_contact_method?: string
  consultation_type?: string
  message?: string
  status: 'pending' | 'contacted' | 'completed'
  created_at: string
}
