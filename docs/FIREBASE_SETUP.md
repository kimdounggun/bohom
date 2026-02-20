# Firebase 설정 가이드

## 1. Firebase 프로젝트 생성

1. [Firebase Console](https://console.firebase.google.com/)에 접속
2. "프로젝트 추가" 클릭
3. 프로젝트 이름 입력 및 Google Analytics 설정 (선택)
4. 프로젝트 생성 완료

## 2. Firebase 설정 정보 확인

Firebase Console > 프로젝트 설정 > 일반 탭에서 다음 정보 확인:

- **API 키**: `AIzaSyAddOFVXDsEv3j4a9jJ5d-sr63KItDrjtE` (이미 제공됨)
- **프로젝트 ID**: `your-project-id`
- **Auth 도메인**: `your-project.firebaseapp.com`
- **Storage 버킷**: `your-project.appspot.com`
- **메시징 발신자 ID**: 숫자 ID
- **앱 ID**: `your-app-id`

## 3. Firestore 데이터베이스 생성

1. Firebase Console > Firestore Database
2. "데이터베이스 만들기" 클릭
3. 프로덕션 모드로 시작 (나중에 보안 규칙 설정)
4. 위치 선택 (가장 가까운 리전 권장)

## 4. Firestore 보안 규칙 설정

Firebase Console > Firestore Database > 규칙 탭에서 `firebase/firestore.rules` 내용 복사하여 설정

## 5. 환경 변수 설정

`.env.local` 파일 생성:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyAddOFVXDsEv3j4a9jJ5d-sr63KItDrjtE
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
NEXT_PUBLIC_FIREBASE_APP_ID=your-app-id
```

## 6. 초기 데이터 추가

Firebase Console > Firestore Database에서 수동으로 데이터 추가하거나, `firebase/init-data.js`의 샘플 데이터를 참고하여 추가:

### 컬렉션 구조

1. **profiles** 컬렉션
   - slug, name, title, phone, email, kakao_channel_url, introduction, consultation_method 등

2. **certifications** 컬렉션
   - profile_id, name, issuer, issue_date, certificate_number 등

3. **careers** 컬렉션
   - profile_id, company_name, position, start_date, end_date, description 등

4. **cases** 컬렉션
   - profile_id, title, category, description, client_age_range, coverage_amount, premium_amount, result 등

5. **reviews** 컬렉션
   - profile_id, client_name, client_age_range, rating, content, is_verified 등

6. **consultations** 컬렉션
   - profile_id, name, phone, email, preferred_contact_method, consultation_type, message, status 등

## 7. 의존성 설치

```bash
npm install
```

## 8. 개발 서버 실행

```bash
npm run dev
```

## 주의사항

- Firestore의 `orderBy` 쿼리는 복합 인덱스가 필요할 수 있습니다. 오류 발생 시 Firebase Console에서 인덱스 생성 링크를 따라 인덱스를 생성하세요.
- 현재는 클라이언트 사이드 정렬을 사용하여 인덱스 없이도 작동합니다.
- 프로덕션 환경에서는 보안 규칙을 더 엄격하게 설정하세요.
