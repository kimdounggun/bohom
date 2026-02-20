export interface Profile {
  id: string
  slug: string
  name: string
  /** 고객 마음을 끌 한 줄 훅 (예: 당신의 10년 뒤 자산, 숫자로 증명하겠습니다) */
  headline?: string
  title?: string
  phone?: string
  email?: string
  kakao_channel_url?: string
  profile_image_url?: string
  introduction?: string
  consultation_method?: string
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
