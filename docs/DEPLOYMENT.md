# 배포 가이드

## 1. Supabase 설정

### 1.1 Supabase 프로젝트 생성

1. [Supabase](https://supabase.com)에 가입 및 로그인
2. "New Project" 클릭
3. 프로젝트 이름, 데이터베이스 비밀번호 설정
4. 리전 선택 (가장 가까운 리전 권장)
5. 프로젝트 생성 대기 (약 2분)

### 1.2 데이터베이스 스키마 설정

1. Supabase 대시보드에서 "SQL Editor" 메뉴 선택
2. `supabase/schema.sql` 파일의 내용을 복사하여 실행
3. `supabase/sample-data.sql` 파일의 내용을 복사하여 실행 (샘플 데이터)

### 1.3 API 키 확인

1. Supabase 대시보드에서 "Settings" > "API" 메뉴 선택
2. 다음 정보를 복사:
   - Project URL (`NEXT_PUBLIC_SUPABASE_URL`)
   - anon public key (`NEXT_PUBLIC_SUPABASE_ANON_KEY`)
   - service_role key (`SUPABASE_SERVICE_ROLE_KEY`) - 주의: 서버에서만 사용

## 2. 로컬 개발 환경 설정

### 2.1 프로젝트 클론 및 설치

```bash
# 의존성 설치
npm install

# 환경 변수 파일 생성
cp .env.example .env.local
```

### 2.2 환경 변수 설정

`.env.local` 파일을 열고 Supabase 정보를 입력:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

### 2.3 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000) 접속

### 2.4 샘플 프로필 확인

- 프로필 페이지: http://localhost:3000/김철수
- 관리자 페이지: http://localhost:3000/admin

## 3. Vercel 배포

### 3.1 GitHub 저장소 준비

```bash
# Git 초기화 (아직 안 했다면)
git init
git add .
git commit -m "Initial commit"

# GitHub에 저장소 생성 후
git remote add origin https://github.com/your-username/bohom-page.git
git push -u origin main
```

### 3.2 Vercel 배포

1. [Vercel](https://vercel.com)에 가입 및 로그인
2. "Add New..." > "Project" 클릭
3. GitHub 저장소 선택 또는 Import
4. 프로젝트 설정:
   - Framework Preset: Next.js
   - Root Directory: `./` (기본값)
   - Build Command: `npm run build` (기본값)
   - Output Directory: `.next` (기본값)
5. "Environment Variables" 섹션에서 환경 변수 추가:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
6. "Deploy" 클릭

### 3.3 배포 확인

배포 완료 후 제공되는 URL로 접속하여 확인:
- 예: `https://bohom-page.vercel.app/김철수`

## 4. 도메인 연결

### 4.1 Vercel에서 도메인 추가

1. Vercel 대시보드에서 프로젝트 선택
2. "Settings" > "Domains" 메뉴 선택
3. 도메인 입력 (예: `yourdomain.com`)
4. "Add" 클릭

### 4.2 DNS 설정

Vercel에서 제공하는 DNS 레코드를 도메인 제공업체에 추가:

**A 레코드:**
```
Type: A
Name: @
Value: 76.76.21.21
```

**CNAME 레코드:**
```
Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

### 4.3 SSL 인증서

Vercel이 자동으로 SSL 인증서를 발급합니다 (약 1-2분 소요)

## 5. 프로덕션 체크리스트

- [ ] 환경 변수가 올바르게 설정되었는지 확인
- [ ] Supabase RLS 정책이 올바르게 설정되었는지 확인
- [ ] 샘플 데이터가 제대로 로드되는지 확인
- [ ] 상담 신청 폼이 정상 작동하는지 확인
- [ ] 관리자 페이지 접근 가능한지 확인
- [ ] 모바일 반응형이 제대로 작동하는지 확인
- [ ] SEO 메타태그가 올바르게 설정되었는지 확인

## 6. 트러블슈팅

### 이미지가 표시되지 않는 경우

1. `next.config.js`의 `images.remotePatterns`에 이미지 도메인 추가
2. Supabase Storage를 사용하는 경우 Storage 버킷의 공개 설정 확인

### RLS 정책 오류

1. Supabase 대시보드에서 "Authentication" > "Policies" 확인
2. 공개 읽기가 필요한 테이블에 정책이 설정되어 있는지 확인

### 빌드 오류

1. `npm run build` 로컬에서 실행하여 오류 확인
2. TypeScript 타입 오류 확인
3. 환경 변수 누락 확인

## 7. 성능 최적화

### 이미지 최적화

- Next.js Image 컴포넌트 사용 (이미 적용됨)
- 이미지 크기 최적화 (WebP 형식 권장)
- Supabase Storage 또는 CDN 사용

### 데이터베이스 최적화

- 인덱스가 올바르게 설정되었는지 확인
- 불필요한 데이터 조회 최소화
- 페이지네이션 구현 (향후)

## 8. 보안 체크리스트

- [ ] 환경 변수가 `.env.local`에만 있고 Git에 커밋되지 않았는지 확인
- [ ] `SUPABASE_SERVICE_ROLE_KEY`가 클라이언트 코드에서 사용되지 않는지 확인
- [ ] RLS 정책이 올바르게 설정되었는지 확인
- [ ] 폼 입력 검증이 제대로 작동하는지 확인
- [ ] XSS 방지를 위한 입력값 이스케이프 확인
