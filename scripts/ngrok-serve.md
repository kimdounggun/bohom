# ngrok으로 임시 공유하기

친구에게 링크 하나로 보여주려면 아래 순서대로 진행하세요.

## 1단계: 개발 서버 실행

**터미널 1**에서:
```bash
cd c:\Users\user\Desktop\bohom-page
npm run dev
```

서버가 `http://localhost:3000`에서 준비될 때까지 대기하세요.

---

## 2단계: ngrok 실행

### ngrok 설치 (처음 한 번만)

**방법 A - 공식 사이트 (권장)**
1. https://ngrok.com/download 접속
2. Windows용 다운로드
3. 압축 풀고 `ngrok.exe`를 사용하거나, `PATH`에 추가

**방법 B - winget**
```powershell
winget install ngrok.ngrok
```

### ngrok으로 터널 열기

**터미널 2** (새 터미널)에서:
```bash
ngrok http 3000
```

또는 npx로:
```bash
npx ngrok http 3000
```

---

## 3단계: 링크 전달

ngrok 실행 후 터미널에 예시처럼 URL이 표시됩니다:

```
Forwarding    https://xxxx-xx-xx-xx-xx.ngrok-free.app -> http://localhost:3000
```

**이 `https://...` 주소**를 친구에게 보내면 됩니다.

프로필 페이지 직접 링크:
```
https://xxxx-xx-xx-xx-xx.ngrok-free.app/%EA%B9%80%EC%B2%A0%EC%88%98
```
또는
```
https://xxxx-xx-xx-xx-xx.ngrok-free.app/김철수
```

---

## 주의사항

1. **ngrok이 켜져 있는 동안만** 접속 가능합니다. ngrok 터미널을 닫으면 링크가 끊깁니다.
2. **개발 서버(npm run dev)**도 계속 실행 상태여야 합니다.
3. ngrok 무료 버전은 매번 다른 URL이 생성됩니다. 다시 실행하면 링크가 바뀝니다.
4. 첫 접속 시 ngrok 무료 화면이 나올 수 있습니다. "Visit Site" 클릭하면 됩니다.
