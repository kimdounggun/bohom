-- 보험설계사 프로필 테이블
CREATE TABLE profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL, -- URL 슬러그 (예: '김철수')
  name TEXT NOT NULL,
  title TEXT, -- 직책 (예: '보험설계사', 'CFP')
  phone TEXT,
  email TEXT,
  kakao_channel_url TEXT, -- 카카오톡 채널 URL
  profile_image_url TEXT,
  introduction TEXT, -- 자기소개
  consultation_method TEXT, -- 상담 방식 설명
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 자격증 테이블
CREATE TABLE certifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  name TEXT NOT NULL, -- 자격증 명
  issuer TEXT, -- 발급 기관
  issue_date DATE,
  expiry_date DATE,
  certificate_number TEXT,
  image_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 경력 테이블
CREATE TABLE careers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  company_name TEXT NOT NULL,
  position TEXT,
  start_date DATE NOT NULL,
  end_date DATE, -- NULL이면 현재 재직 중
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 처리사례 테이블
CREATE TABLE cases (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  category TEXT, -- 보험 종류 (생명, 손해, 건강 등)
  description TEXT NOT NULL,
  client_age_range TEXT, -- 고객 연령대 (예: '30대')
  coverage_amount TEXT, -- 보장 금액
  premium_amount TEXT, -- 보험료
  result TEXT, -- 처리 결과
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 고객 후기 테이블
CREATE TABLE reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  client_name TEXT NOT NULL,
  client_age_range TEXT,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  content TEXT NOT NULL,
  is_verified BOOLEAN DEFAULT false, -- 검증된 후기 여부
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 상담 신청 테이블
CREATE TABLE consultations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  preferred_contact_method TEXT, -- 선호 연락 방법
  consultation_type TEXT, -- 상담 유형
  message TEXT,
  status TEXT DEFAULT 'pending', -- pending, contacted, completed
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 관리자 인증 테이블 (각 프로필별 관리자)
CREATE TABLE profile_admins (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  password_hash TEXT NOT NULL, -- Supabase Auth 사용 시 불필요
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(profile_id, email)
);

-- 인덱스 생성
CREATE INDEX idx_profiles_slug ON profiles(slug);
CREATE INDEX idx_certifications_profile ON certifications(profile_id);
CREATE INDEX idx_careers_profile ON careers(profile_id);
CREATE INDEX idx_cases_profile ON cases(profile_id);
CREATE INDEX idx_reviews_profile ON reviews(profile_id);
CREATE INDEX idx_consultations_profile ON consultations(profile_id);

-- RLS (Row Level Security) 정책
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE certifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE careers ENABLE ROW LEVEL SECURITY;
ALTER TABLE cases ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE consultations ENABLE ROW LEVEL SECURITY;

-- 공개 읽기 정책 (모든 사용자가 프로필 정보를 볼 수 있음)
CREATE POLICY "Public profiles are viewable by everyone"
  ON profiles FOR SELECT
  USING (true);

CREATE POLICY "Public certifications are viewable by everyone"
  ON certifications FOR SELECT
  USING (true);

CREATE POLICY "Public careers are viewable by everyone"
  ON careers FOR SELECT
  USING (true);

CREATE POLICY "Public cases are viewable by everyone"
  ON cases FOR SELECT
  USING (true);

CREATE POLICY "Public reviews are viewable by everyone"
  ON reviews FOR SELECT
  USING (true);

-- 상담 신청은 누구나 생성 가능
CREATE POLICY "Anyone can create consultations"
  ON consultations FOR INSERT
  WITH CHECK (true);

-- 프로필 업데이트는 관리자만 가능 (추후 인증 추가 필요)
-- CREATE POLICY "Profile admins can update profiles"
--   ON profiles FOR UPDATE
--   USING (auth.uid() IN (SELECT user_id FROM profile_admins WHERE profile_id = profiles.id));

-- updated_at 자동 업데이트 함수
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_cases_updated_at BEFORE UPDATE ON cases
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
