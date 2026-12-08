@echo off
chcp 65001 >nul
cd /d "%~dp0"

echo.
echo  正在构建...
echo  ----------------------------------------
call npm run build
if errorlevel 1 (
  echo.
  echo  构建失败，上面有报错信息，没有发布。
  echo.
  pause
  exit /b 1
)

echo.
echo  正在提交...
echo  ----------------------------------------
git add -A
git commit -m "更新文章"
if errorlevel 1 echo  （没有新改动，跳过提交）

echo.
echo  正在推送...
echo  ----------------------------------------
git push
if errorlevel 1 (
  echo.
  echo  推送失败，检查网络或 SSH 配置。
  echo.
  pause
  exit /b 1
)

echo.
echo  发布完成。等一分钟左右，线上就更新了：
echo  https://yangryu.github.io/Ryu/
echo.
timeout /t 3 >nul
