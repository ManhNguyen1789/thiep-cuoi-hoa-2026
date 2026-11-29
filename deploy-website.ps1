# Deploy script for LandingPageThiepCuoiHoa
# ------------------------------------------------------------
# 1. Kiểm tra Git đã được cài đặt chưa
if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
    Write-Host "Git chưa được cài đặt. Vui lòng tải và cài đặt từ https://git-scm.com/download/win" -ForegroundColor Red
    exit 1
}

# 2. Đặt các biến môi trường (cập nhật theo tài khoản của bạn)
$repoOwner = "YOUR_GITHUB_USERNAME"   # <--- thay bằng tên người dùng GitHub của bạn
$repoName  = "thiệp-cuoi-hoa"         # <--- tên repository muốn tạo
$remoteUrl = "https://github.com/$repoOwner/$repoName.git"

# 3. Khởi tạo Git (nếu chưa có .git)
if (-not (Test-Path ".git")) {
    git init
    Write-Host "Initialized empty Git repository" -ForegroundColor Green
}

# 4. Thêm remote (nếu chưa tồn tại)
$existingRemote = git remote | Where-Object { $_ -eq "origin" }
if (-not $existingRemote) {
    git remote add origin $remoteUrl
    Write-Host "Remote 'origin' added: $remoteUrl" -ForegroundColor Green
}

# 5. Thêm toàn bộ file và commit
git add .
git commit -m "Deploy thiệp cưới – fix background & auto‑slide + links generator"

# 6. Đẩy lên GitHub (đầu tiên tạo repo trên GitHub nếu chưa có)
#    Nếu repo chưa tồn tại, hãy tạo thủ công trên GitHub và bật "Initialize this repository with a README" = false.
#    Sau khi repo tồn tại, chạy lệnh sau để đẩy lên nhánh main (hoặc master).

# Kiểm tra nhánh hiện tại
$currentBranch = git rev-parse --abbrev-ref HEAD
if ($currentBranch -ne "main" -and $currentBranch -ne "master") {
    # Đổi nhánh sang main nếu muốn
    git branch -M main
    $currentBranch = "main"
}

# Đẩy lên remote
git push -u origin $currentBranch

# 7. Kích hoạt GitHub Pages (yêu cầu GitHub Personal Access Token)
#    Tạo token với scope "repo" và "public_repo" (hoặc "repo" cho repo private).
#    Đặt token vào biến môi trường GITHUB_TOKEN trước khi chạy script.

if ($env:GITHUB_TOKEN) {
    $apiUrl = "https://api.github.com/repos/$repoOwner/$repoName/pages"
    $body = @{"source" = @{"branch" = $currentBranch; "path" = "/"}} | ConvertTo-Json
    $headers = @{"Authorization" = "token $env:GITHUB_TOKEN"; "Accept" = "application/vnd.github.v3+json"}
    $response = Invoke-RestMethod -Method Put -Uri $apiUrl -Headers $headers -Body $body -ContentType "application/json"
    Write-Host "GitHub Pages được bật. URL: $($response.html_url)" -ForegroundColor Cyan
} else {
    Write-Host "Biến môi trường GITHUB_TOKEN chưa được thiết lập. Bạn có thể bật GitHub Pages thủ công trong Settings → Pages của repository." -ForegroundColor Yellow
}

# Kết thúc script
Write-Host "Hoàn tất! Kiểm tra URL GitHub Pages (hoặc Netlify nếu bạn sử dụng) để xem trang trên điện thoại." -ForegroundColor Green
