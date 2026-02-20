@echo off
chcp 65001 >nul
echo ========================================
echo   ngrok 임시 공유 스크립트
echo ========================================
echo.
echo [1] 먼저 다른 터미널에서 npm run dev 를 실행해주세요.
echo [2] 그 다음 이 창에서 아무 키나 누르면 ngrok이 실행됩니다.
echo.
pause

echo.
echo ngrok 터널을 여는 중...
echo 생성된 https:// 주소를 친구에게 보내면 됩니다.
echo (Ctrl+C 로 종료)
echo.

ngrok http 3000
