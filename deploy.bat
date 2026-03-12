@echo off
echo ========================================
echo GoGreenIn V3 - GitHub Pages Deployment
echo ========================================
echo.

cd /d "%~dp0"

echo Step 1: Initializing Git repository...
git init
if errorlevel 1 (
    echo Git already initialized
)

echo.
echo Step 2: Adding all files...
git add .

echo.
echo Step 3: Creating commit...
set /p commit_msg="Enter commit message (or press Enter for default): "
if "%commit_msg%"=="" set commit_msg=Update GoGreenIn V3 website

git commit -m "%commit_msg%"

echo.
echo Step 4: Connecting to GitHub...
git remote remove origin 2>nul
git remote add origin https://github.com/sankeashok/gogreeninV3.git

echo.
echo Step 5: Pushing to GitHub...
git branch -M main
git push -u origin main --force

echo.
echo ========================================
echo Deployment Complete!
echo ========================================
echo.
echo Your website will be live in 2-3 minutes at:
echo https://sankeashok.github.io/gogreeninV3/
echo.
echo Next steps:
echo 1. Go to https://github.com/sankeashok/gogreeninV3
echo 2. Click Settings ^> Pages
echo 3. Select 'main' branch and Save
echo 4. Wait 2-3 minutes
echo 5. Visit your live site!
echo.
pause
