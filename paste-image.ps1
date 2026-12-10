# 从剪贴板取图，存进 public/images，并把 markdown 引用复制到剪贴板
$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.Windows.Forms
Add-Type -AssemblyName System.Drawing

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$imgDir = Join-Path $root "public\images"
New-Item -ItemType Directory -Force -Path $imgDir | Out-Null

$img = [System.Windows.Forms.Clipboard]::GetImage()
if ($null -eq $img) {
    Write-Host ""
    Write-Host "  剪贴板里没有图片。" -ForegroundColor Yellow
    Write-Host "  先截图（Win + Shift + S）或者复制一张图，再运行这个。" -ForegroundColor Yellow
    Write-Host ""
    exit 1
}

$name = "img-" + (Get-Date -Format "yyyyMMdd-HHmmss") + ".png"
$path = Join-Path $imgDir $name
$img.Save($path, [System.Drawing.Imaging.ImageFormat]::Png)
$img.Dispose()

$bytes = (Get-Item $path).Length
$kb = [math]::Round($bytes / 1KB)

$md = "![](/Ryu/images/$name)"
Set-Clipboard -Value $md

Write-Host ""
Write-Host "  已保存: public\images\$name  ($kb KB)" -ForegroundColor Green
Write-Host ""
Write-Host "  引用已复制到剪贴板，去 VS Code 里 Ctrl+V 粘贴：" -ForegroundColor Cyan
Write-Host "  $md"
Write-Host ""

if ($kb -gt 800) {
    Write-Host "  提示：这张图 $kb KB 偏大，手机上加载会慢。" -ForegroundColor Yellow
    Write-Host ""
}
