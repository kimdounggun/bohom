# SaaS 확장 설계

## 개요

현재 단일 설계사용 페이지를 멀티 테넌트 SaaS 구조로 확장하는 설계안입니다.

## 아키텍처 변경사항

### 1. 멀티 테넌트 구조

#### 데이터베이스 스키마 변경

```sql
-- 조직/회사 테이블 추가
CREATE TABLE organizations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  subscription_tier TEXT DEFAULT 'free', -- free, basic, premium
  subscription_status TEXT DEFAULT 'active', -- active, cancelled, expired
  subscription_expires_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 프로필에 조직 연결
ALTER TABLE profiles ADD COLUMN organization_id UUID REFERENCES organizations(id);

-- 사용자 인증 테이블 확장
CREATE TABLE users (
  id UUID PRIMARY KEY REFERENCES auth.users(id),
  email TEXT UNIQUE NOT NULL,
  organization_id UUID REFERENCES organizations(id),
  role TEXT DEFAULT 'member', -- owner, admin, member
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

#### RLS 정책 업데이트

```sql
-- 조직별 데이터 격리
CREATE POLICY "Users can only access their organization's data"
  ON profiles FOR ALL
  USING (
    organization_id IN (
      SELECT organization_id FROM users WHERE id = auth.uid()
    )
  );
```

### 2. 구독 모델

#### 구독 티어

- **Free**: 기본 프로필 1개, 처리사례 5개, 후기 10개
- **Basic**: 프로필 3개, 무제한 처리사례/후기, 기본 분석
- **Premium**: 무제한 프로필, 고급 분석, 커스텀 도메인, 우선 지원

#### 결제 통합

- Stripe 또는 토스페이먼츠 연동
- 월/연 구독 모델
- 웹훅을 통한 구독 상태 동기화

### 3. 관리자 대시보드

#### 기능

- 조직 관리
- 멤버 초대 및 권한 관리
- 구독 관리
- 통계 및 분석
  - 페이지 조회수
  - 상담 신청 수
  - 전환율 분석
- 설정 관리

### 4. 템플릿 시스템

#### 구조

```typescript
interface Template {
  id: string
  name: string
  preview_image: string
  components: ComponentConfig[]
  styles: StyleConfig
}

// 조직별 템플릿 선택
ALTER TABLE organizations ADD COLUMN template_id UUID;
```

#### 커스터마이징

- 색상 테마
- 레이아웃 선택
- 섹션 순서 조정
- 커스텀 CSS (Premium)

### 5. 통합 기능

#### CRM 연동

- 상담 신청 자동 CRM 등록
- 고객 정보 동기화
- 팔로우업 자동화

#### 캘린더 연동

- Google Calendar / Outlook 연동
- 상담 일정 자동 예약
- 알림 설정

#### 분석 도구

- Google Analytics 연동
- 커스텀 이벤트 추적
- A/B 테스트 기능

## 마이그레이션 전략

### Phase 1: 기존 데이터 마이그레이션

1. 모든 기존 프로필에 기본 조직 생성
2. 기존 사용자 계정 생성 및 연결
3. 데이터 무결성 검증

### Phase 2: 멀티 테넌트 적용

1. RLS 정책 업데이트
2. API 엔드포인트 수정
3. 프론트엔드 조직 컨텍스트 추가

### Phase 3: 구독 시스템 도입

1. 결제 시스템 통합
2. 구독 관리 UI 구현
3. 사용량 제한 로직 구현

## 기술 스택 확장

- **결제**: Stripe / 토스페이먼츠
- **이메일**: SendGrid / AWS SES
- **분석**: PostHog / Mixpanel
- **모니터링**: Sentry
- **로깅**: Logtail / Datadog

## 보안 고려사항

- 조직 간 데이터 완전 격리
- API Rate Limiting
- 결제 정보 암호화
- 감사 로그 (Audit Log)

## 예상 개발 기간

- Phase 1: 2주
- Phase 2: 3주
- Phase 3: 4주
- 총 9주 (약 2개월)
