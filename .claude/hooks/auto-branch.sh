#!/usr/bin/env bash
b=$(git branch --show-current 2>/dev/null)
if [ "$b" = "main" ]; then
  ts=$(date +%Y%m%d-%H%M)
  git checkout -b "work/$ts"
fi
