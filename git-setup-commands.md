# Git Setup Commands for Sustainable Product Recommender

## Initialize Git Repository (if not already done)
```bash
git init
```

## Add all files to staging
```bash
git add .
```

## Create initial commit
```bash
git commit -m "🌱 Initial commit: Sustainable Product Recommender

- Modern React + TypeScript application
- Real sustainability calculations with LCA methodology
- Comprehensive product catalog with search and filtering
- Performance optimized with code splitting and lazy loading
- Accessibility compliant (WCAG 2.1 AA)
- INR pricing for Indian market
- Science-based CO2 and water usage calculations
- Responsive design with Tailwind CSS
- Complete documentation and roadmap"
```

## Add GitHub remote (replace YOUR_USERNAME with your actual GitHub username)
```bash
git remote add origin https://github.com/YOUR_USERNAME/sustainable-product-recommender.git
```

## Push to GitHub
```bash
git branch -M main
git push -u origin main
```

## Alternative: Using SSH (if you have SSH keys set up)
```bash
git remote add origin git@github.com:YOUR_USERNAME/sustainable-product-recommender.git
git branch -M main
git push -u origin main
```

## Verify the push
```bash
git remote -v
git status
```

## Future commits (after initial setup)
```bash
# Add changes
git add .

# Commit with descriptive message
git commit -m "✨ Add new feature: [describe your changes]"

# Push to GitHub
git push
```

## Useful Git Commands for Development
```bash
# Check status
git status

# View commit history
git log --oneline

# Create and switch to new branch
git checkout -b feature/new-feature

# Switch back to main branch
git checkout main

# Merge feature branch
git merge feature/new-feature

# Delete feature branch
git branch -d feature/new-feature
```