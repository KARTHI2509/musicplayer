@echo off
echo ==============================================
echo Pushing Music Player to GitHub...
echo ==============================================

echo [1/5] Initializing Git...
git init

echo [2/5] Staging all files...
git add .

echo [3/5] Committing changes...
git commit -m "feat: first commit - premium music player"

echo [4/5] Setting main branch...
git branch -M main

echo [5/5] Connecting to remote origin and pushing...
git remote remove origin 2>nul
git remote add origin https://github.com/KARTHI2509/musicplayer.git
git push -u origin main --force

echo ==============================================
echo Done! Code pushed successfully to KARTHI2509/musicplayer
echo ==============================================
pause
