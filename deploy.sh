#!/bin/bash

export AWS_ACCESS_KEY_ID=test
export AWS_SECRET_ACCESS_KEY=test
export AWS_DEFAULT_REGION=us-east-1

APP=$1
MFE_APP=$2

echo "Application: $APP"
echo "Micro Frontend App: $MFE_APP"

# Function with args


build() {
  cd $MFE_APP
  echo "Building $APP/$MFE_APP"
  npm run build
}

deploy() {
  cd $MFE_APP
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

build

deploy