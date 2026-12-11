@echo off
cd /d "%~dp0"
echo === Updating https://github.com/bianbianx/PanQuest.git ===
if not exist ".git" (
  git init
)
git branch -M main
git remote remove origin 2>nul
git remote add origin https://github.com/bianbianx/PanQuest.git
git add .
git commit -m "Update PanQuest website and ESP32-S firmware"
git pull origin main --allow-unrelated-histories --no-edit -X ours
git push -u origin main
echo.
echo Done! Your GitHub repo and GitHub Pages site will update within ~1 minute.
pause
