# Push Funatics agency site to MHurrara/funatics.dev
# Run in PowerShell:  cd "C:\Users\user\Downloads\agency\agency"
#                     .\push-to-github.ps1

$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

$remote = "https://github.com/MHurrara/funatics.dev.git"

if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
    Write-Host "Install Git first: https://git-scm.com/download/win" -ForegroundColor Red
    exit 1
}

if (-not (Test-Path ".git")) {
    git init
    git branch -M main
}

$remotes = @(git remote 2>$null)
if ($remotes -contains "origin") {
    $existing = git remote get-url origin
    if ($existing -ne $remote) {
        git remote set-url origin $remote
    }
} else {
    git remote add origin $remote
}

$name = git config user.name 2>$null
$email = git config user.email 2>$null
if (-not $name -or -not $email) {
    Write-Host "Git needs your name and email once (for commits):" -ForegroundColor Yellow
    if (-not $name) { git config user.name "MHurrara" }
    if (-not $email) { git config user.email "MHurrara@users.noreply.github.com" }
}

git add -A
$status = git status --porcelain
if (-not $status) {
    Write-Host "Nothing new to commit." -ForegroundColor Yellow
} else {
    git commit -m "Add Funatics agency static site for Vercel"
}

Write-Host "Pushing to $remote ..." -ForegroundColor Cyan
git push -u origin main

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "Done. Vercel should auto-deploy funatics-dev." -ForegroundColor Green
    Write-Host "Check: https://funatics-dev.vercel.app" -ForegroundColor Green
} else {
    Write-Host ""
    Write-Host "Push failed. Sign in to GitHub, then run this script again:" -ForegroundColor Red
    Write-Host "  gh auth login" -ForegroundColor Yellow
    Write-Host "Or sign in when Git Credential Manager prompts you in the browser." -ForegroundColor Yellow
}
