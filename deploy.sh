#!/bin/bash

# Colores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to show usage
show_help() {
    echo "Usage: $0 {shell|comments|home|all}"
    echo ""
    echo "Options:"
    echo "  shell    - Deploy shell app"
    echo "  comments - Deploy comments app"
    echo "  home     - Deploy home app"
    echo "  all      - Deploy all apps"
}

deploy() {
  APP="blog-app"
  local MFE_APP=$1
  echo "Application: $APP"
  echo "Micro Frontend App: $MFE_APP"
  # Build
  cd $MFE_APP
  echo "Building $APP/$MFE_APP"
  npm run build

  # Deploy
  AWS_S3_BUCKET="dadadev"
  AWS_S3_BUCKET_PATH="s3://$AWS_S3_BUCKET"

  if [ "$MFE_APP" == *"-shell" ]; then
      AWS_S3_BUCKET_PATH="$AWS_S3_BUCKET_PATH/$APP"
  else
      AWS_S3_BUCKET_PATH="$AWS_S3_BUCKET_PATH/$APP/remote/$MFE_APP"
  fi

  echo "Deploying to $AWS_S3_BUCKET_PATH"

  aws --endpoint-url=http://localhost:4566 s3 sync dist/ $AWS_S3_BUCKET_PATH
}

case "$1" in
    shell)
        deploy "mfe-blog-shell"
        ;;
    comments)
        deploy "mfe-blog-comments"
        ;;
    home)
        deploy "mfe-blog-home"
        ;;
    all)
        deploy "mfe-blog-shell"
        deploy "mfe-blog-comments"
        deploy "mfe-blog-home"
        ;;
    *)
        if [ -z "$1" ]; then
            echo "Empty option, is required one of: {shell|comments|home|all}"
        else
            echo "Invalid option: $1"
        fi

        show_help
        exit 1
        ;;
esac