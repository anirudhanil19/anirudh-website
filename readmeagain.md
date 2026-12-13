# Updating This Repository with Git

Use these commands from the project folder (`D:\Assignment\Portfolio`) to save your changes and push them to GitHub.

## 1. Check your changes

```powershell
git status
git diff
```

## 2. Stage the files

Stage everything you intend to publish:

```powershell
git add .
```

Or stage only selected files:

```powershell
git add index.html style.css script.js
```

## 3. Commit your changes

```powershell
git commit -m "Describe your changes"
```

## 4. Push to GitHub

This repository's default branch is `main`:

```powershell
git push origin main
```

For the first push of a new branch, set its upstream with:

```powershell
git push -u origin <branch-name>
```

## Complete example

```powershell
Set-Location 'D:\Assignment\Portfolio'
git status
git add .
git commit -m "Update portfolio content"
git push origin main
```

If Git says there is nothing to commit, there are no staged changes to save. If authentication is requested, use GitHub's supported sign-in flow; do not put passwords or access tokens in this file or in a command saved to your history.
