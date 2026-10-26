#!/bin/bash
# ==============================================================================
# GHENA SYSTEMS (HANIDEVINF) — Automation Repositories Auto-Publisher
# Creates 3 brand new repositories on https://github.com/HANIDEVINF and pushes code
# ==============================================================================

set -e

GITHUB_USER="HANIDEVINF"

echo "=========================================================="
echo "🚀 Pushing Automation Workflow Repositories to $GITHUB_USER"
echo "=========================================================="

if [ -z "$GITHUB_TOKEN" ]; then
  echo "👉 Enter your GitHub Personal Access Token (classic with repo scope):"
  read -s GITHUB_TOKEN
fi

create_and_push_repo() {
  REPO_NAME=$1
  REPO_DIR=$2
  REPO_DESC=$3

  echo ""
  echo "📦 Processing: $REPO_NAME..."

  # 1. Create repository on GitHub via REST API
  HTTP_STATUS=$(curl -s -o /dev/null -w "%{http_code}" -X POST \
    -H "Authorization: token $GITHUB_TOKEN" \
    -H "Accept: application/vnd.github.v3+json" \
    https://api.github.com/user/repos \
    -d "{\"name\":\"$REPO_NAME\",\"description\":\"$REPO_DESC\",\"private\":false}")

  if [ "$HTTP_STATUS" -eq 201 ]; then
    echo "✅ Successfully created repository: https://github.com/$GITHUB_USER/$REPO_NAME"
  elif [ "$HTTP_STATUS" -eq 422 ]; then
    echo "ℹ️ Repository $REPO_NAME already exists on GitHub, updating code..."
  else
    echo "⚠️ GitHub API returned status $HTTP_STATUS. Continuing with push..."
  fi

  # 2. Initialize git and push files
  cd "$REPO_DIR"
  rm -rf .git
  git init
  git config user.name "$GITHUB_USER"
  git config user.email "hanighena4@gmail.com"
  git add .
  git commit -m "feat: initial production automation workflow architecture"
  git branch -M main
  git remote add origin "https://$GITHUB_USER:$GITHUB_TOKEN@github.com/$GITHUB_USER/$REPO_NAME.git"
  git push -u origin main --force
  cd - > /dev/null

  echo "🎉 Pushed to: https://github.com/$GITHUB_USER/$REPO_NAME"
}

# 1. Clinic Automation Workflow
create_and_push_repo "clinic-automation-workflow" "workflows/clinic-automation-workflow" "FHIR Clinical Practice & Patient Journey Automation (Medplum + Cal.com + n8n + Tadjmeel Doctor Suite)"

# 2. E-Commerce Operations & 58-Wilaya Logistics
create_and_push_repo "ecom-logistics-automation" "workflows/ecom-logistics-automation" "E-Commerce COD & 58-Wilaya Logistics Automation (Medusa.js + n8n + Yalidine/ZR Express + DZD ERP G50)"

# 3. Omnichannel Multimodal AI (WhatsApp, Instagram, Audio & Voice Calls)
create_and_push_repo "omnichannel-ai-voice-agent" "workflows/omnichannel-ai-voice-agent" "Omnichannel Multimodal AI Engagement Suite (Chatwoot + Evolution API + LiveKit Realtime Voice Calling)"

echo ""
echo "=========================================================="
echo "✨ ALL 3 REPOSITORIES ARE NOW LIVE ON GITHUB!"
echo "1. https://github.com/$GITHUB_USER/clinic-automation-workflow"
echo "2. https://github.com/$GITHUB_USER/ecom-logistics-automation"
echo "3. https://github.com/$GITHUB_USER/omnichannel-ai-voice-agent"
echo "=========================================================="
