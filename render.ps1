# Render video with custom props from props.json
# Usage: .\render.ps1

Write-Host "🎬 Rendering video with props from props.json..." -ForegroundColor Cyan

npx remotion render MyComp out/video.mp4 --props=props.json

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Video rendered successfully!" -ForegroundColor Green
    Write-Host "📁 Output: out/video.mp4" -ForegroundColor Yellow
} else {
    Write-Host "❌ Render failed" -ForegroundColor Red
}
