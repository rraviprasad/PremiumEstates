@echo off
set PATH=%PATH%;C:\Program Files\Git\cmd
git config user.email "rraviprasad@github.com"
git config user.name "rraviprasad"
git add .
git commit -m "Initial commit"
git branch -M main
git push -u origin main
