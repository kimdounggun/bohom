# 보험설계사 개인 신뢰 페이지

명함 대신 링크 하나로 보험설계사의 신뢰(경력, 자격, 처리사례, 상담 방식)를 보여주고 상담 전환을 높이는 모바일 최적화 웹페이지입니다.

## 🎯 주요 기능

- **개인 프로필 페이지**: 경력, 자격증, 처리사례, 고객 후기, 상담 방식 표시
- **처리사례 CRUD**: 보험설계사가 본인의 처리사례를 관리
- **고객 후기 CRUD**: 고객 후기를 등록하고 관리
- **상담 신청 폼**: 고객이 상담을 신청하고 DB에 저장
- **카카오톡 상담 링크**: 원클릭 카카오톡 상담 연결
- **관리자 페이지**: 설계사가 본인 정보 수정 가능
- **모바일 최적화**: 모바일 퍼스트 반응형 디자인
- **SEO 최적화**: 기본 메타태그 설정

## 🛠 기술 스택

- **프론트엔드**: Next.js 14 (App Router), React 18, Tailwind CSS
- **백엔드**: Supabase (PostgreSQL, Auth, Storage)
- **배포**: Vercel
- **폼 검증**: React Hook Form + Zod

## 📋 프로젝트 구조

```
bohom-page/
├── app/                    # Next.js App Router
│   ├── [slug]/            # 동적 라우팅 (설계사별 페이지)
│   ├── admin/             # 관리자 페이지
│   └── api/               # API 라우트
├── components/            # 재사용 가능한 컴포넌트
│   ├── sections/          # 페이지 섹션 컴포넌트
│   └── ui/                # UI 컴포넌트
├── lib/                   # 유틸리티 및 설정
│   └── supabase/          # Supabase 클라이언트
├── types/                 # TypeScript 타입 정의
└── public/                # 정적 파일
```

## 🚀 시작하기

### 1. 환경 변수 설정

`.env.local` 파일을 생성하고 Supabase 정보를 입력하세요:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

### 2. 의존성 설치

```bash
npm install
```

### 3. Supabase 데이터베이스 설정

`supabase/schema.sql` 파일의 SQL을 Supabase SQL Editor에서 실행하세요.

### 4. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

## 📊 데이터베이스 스키마

- `profiles`: 설계사 프로필 정보
- `certifications`: 자격증 정보
- `careers`: 경력 정보
- `cases`: 처리사례
- `reviews`: 고객 후기
- `consultations`: 상담 신청 내역

자세한 스키마는 `supabase/schema.sql`을 참고하세요.

## 🌐 배포

### Vercel 배포

1. GitHub에 프로젝트 푸시
2. [Vercel](https://vercel.com)에 로그인
3. "New Project" 클릭 후 GitHub 저장소 선택
4. 환경 변수 설정:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
5. "Deploy" 클릭

### 도메인 연결

1. Vercel 대시보드에서 프로젝트 선택
2. Settings > Domains에서 도메인 추가
3. DNS 설정을 따라 도메인 연결

## 📱 사용 예시

설계사 페이지 접속: `https://yourdomain.com/김철수`
- 고객이 링크를 클릭하면 설계사의 프로필 페이지가 표시됩니다.
- 상담 신청 버튼을 클릭하면 폼이 나타나고, 제출 시 DB에 저장됩니다.
- 카카오톡 버튼을 클릭하면 카카오톡 채널로 연결됩니다.

관리자 페이지 접속: `https://yourdomain.com/admin`
- 설계사가 본인 정보를 수정할 수 있습니다.
- 처리사례와 후기를 추가/수정/삭제할 수 있습니다.

## 🔒 보안

- Supabase Row Level Security (RLS) 활성화
- 환경 변수를 통한 민감 정보 관리
- 폼 입력 검증 (Zod)
- XSS 방지를 위한 React 기본 보안 기능 활용

## 🚀 향후 확장 계획

### SaaS 구조로 확장

1. **멀티 테넌트 구조**: 각 설계사별 독립된 데이터 공간
2. **구독 모델**: 월 과금형 서비스로 전환
3. **관리자 대시보드**: 통계, 분석 기능 추가
4. **템플릿 시스템**: 다양한 디자인 템플릿 제공
5. **통합 기능**: CRM 연동, 캘린더 연동 등

자세한 확장 설계는 `docs/saas-expansion.md`를 참고하세요.

## 📄 라이선스

MIT
