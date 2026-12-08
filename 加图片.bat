@echo off
chcp 65001 >nul
cd /d "%~dp0"

if "%~1"=="" (
  echo.
  echo  把图片文件拖到 .bat 图标上就行。
  echo  支持 jpg / png / webp / gif
  echo.
  echo  或者把它拖到 加图片.bat 上（不是拖到文件夹里）
  echo.
  pause
  exit /b
)

:loop
if "%~1"=="" goto done
node add-image.mjs "%~1"
shift
goto loop

:done
echo.
pause
