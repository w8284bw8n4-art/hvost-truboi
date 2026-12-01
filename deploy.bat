@echo off
chcp 65001 >nul
rem Публикует изменения сайта: коммит всех изменений с датой и push в main.
cd /d "%~dp0"

git status --porcelain > "%TEMP%\hvost_status.txt"
for %%A in ("%TEMP%\hvost_status.txt") do if %%~zA==0 (
  echo Изменений нет — публиковать нечего.
  del "%TEMP%\hvost_status.txt"
  pause
  exit /b 0
)
del "%TEMP%\hvost_status.txt"

for /f "usebackq delims=" %%D in (`powershell -NoProfile -Command "Get-Date -Format 'yyyy-MM-dd HH:mm'"`) do set "DATE=%%D"

git add -A || goto :error
git commit -m "Обновление сайта %DATE%" || goto :error
git push origin main || goto :error

echo.
echo Готово! Сайт обновится через 1-2 минуты.
pause
exit /b 0

:error
echo.
echo Что-то пошло не так — посмотрите сообщение выше.
pause
exit /b 1
