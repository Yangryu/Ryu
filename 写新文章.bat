@echo off
chcp 65001 >nul
cd /d "%~dp0"

echo.
echo  新建一篇文章
echo  ----------------------------------------
echo.

set /p TITLE=输入标题（直接回车确认）: 

if "%TITLE%"=="" (
  echo.
  echo  标题不能为空，已取消。
  echo.
  pause
  exit /b 1
)

node new.mjs "%TITLE%" --open

echo.
pause
