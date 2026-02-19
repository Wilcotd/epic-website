# How to push to GitHub

## 1. Create a new repository on GitHub

1. Go to [github.com/new](https://github.com/new)
2. Choose a name (e.g. `epic-website` or `Hihi`)
3. Leave "Initialize with README" **unchecked** (you already have a project)
4. Click **Create repository**

## 2. Initialize git and push from your project

In your terminal, run:

```bash
cd /Users/delvaux/Hihi

# Initialize git (if not already)
git init

# Add all files
git add .

# First commit
git commit -m "Initial commit: Epic frozen food website"

# Add your GitHub repo as remote (replace YOUR_USERNAME and YOUR_REPO with your actual values)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git

# Push to GitHub
git push -u origin main
```

If your default branch is `master` instead of `main`:

```bash
git push -u origin master
```

## 3. Using SSH instead of HTTPS

If you use SSH keys:

```bash
git remote add origin git@github.com:YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

## 4. If the repo already exists on GitHub with content

```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git pull origin main --allow-unrelated-histories
git push -u origin main
```
