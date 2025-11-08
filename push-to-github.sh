#!/bin/bash

echo "================================================================"
echo "           PUSHING TO GITHUB - STEP BY STEP"
echo "================================================================"
echo ""

# Step 1: Initialize git
echo "Step 1: Initializing git repository..."
git init
echo ""

# Step 2: Add remote
echo "Step 2: Adding remote repository..."
git remote add origin https://github.com/String-Gaurav/keet-qa-assignmentTask.git 2>/dev/null || git remote set-url origin https://github.com/String-Gaurav/keet-qa-assignmentTask.git
echo ""

# Step 3: Check status
echo "Step 3: Checking files to be committed..."
git status
echo ""

# Step 4: Add all files
echo "Step 4: Adding all files..."
git add .
echo ""

# Step 5: Commit
echo "Step 5: Creating commit..."
git commit -m "Add Keet mobile automation framework with comprehensive test coverage"
echo ""

# Step 6: Set main branch
echo "Step 6: Setting main branch..."
git branch -M main
echo ""

# Step 7: Push
echo "Step 7: Pushing to GitHub..."
echo "You will be prompted for credentials:"
echo "  Username: String-Gaurav"
echo "  Password: [Your GitHub Personal Access Token]"
echo ""
git push -u origin main
echo ""

echo "================================================================"
echo "                    PUSH COMPLETE!"
echo "================================================================"
echo ""
echo "Your repository is now live at:"
echo "https://github.com/String-Gaurav/keet-qa-assignmentTask"
echo ""

