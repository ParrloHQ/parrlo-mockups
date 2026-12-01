#!/bin/sh
# Кадры M6: sh tools/shoot6.sh  → png-v4/task--m6-*  (ru без суффикса, es/en с --es / --en)
cd "$(dirname "$0")/.." || exit 1
ALL=$(grep -o "'task--m6-[a-z0-9-]*'" app.html | tr -d "'" | sort -u | tr '\n' ' ')
for l in ru es en; do node tools/shoot.js $ALL --l=$l; done
