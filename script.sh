read -p "Enter GitHub username: " USERNAME
read -p "Enter Repository name: " REPO_NAME

URL="https://github.com/${USERNAME}/${REPO_NAME}"

git init

read -p "Do you want to add all files to staging? (y/n): " ADD_ALL
if [[ "$ADD_ALL" == "y" || "$ADD_ALL" == "Y" ]]; then
    git add .
    
    # Remove script.sh from staging
    git reset script.sh

fi

read -p "Enter commit message: " COMMIT_MSG
git commit -m "$COMMIT_MSG"

git branch -M main
git remote add origin "$URL"
git push -u origin main