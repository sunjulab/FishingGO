@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo 낚시GO 앱 AAB 빌드 중... (몇 분 걸립니다, 창을 닫지 마세요)
powershell -NoProfile -ExecutionPolicy Bypass -File build-aab.ps1 > 앱빌드_로그.txt 2>&1
echo 종료코드 %errorlevel% >> 앱빌드_로그.txt
echo 끝났습니다. 결과는 앱빌드_로그.txt 에 있습니다.
