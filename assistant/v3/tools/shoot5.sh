#!/bin/sh
# Кадры M5: sh tools/shoot5.sh  → png-v4/ch--m5-*  (ru без суффикса, es/en с --es / --en)
cd "$(dirname "$0")/.." || exit 1
ALL=$(grep -o "'ch--m5-[a-z0-9-]*'" app.html | tr -d "'" | sort -u | tr '\n' ' ')
for l in ru es en; do node tools/shoot.js $ALL --l=$l; done
