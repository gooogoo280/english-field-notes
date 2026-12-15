#!/bin/zsh

cd "$(dirname "$0")" || exit 1

page="$PWD/index.html"

# 优先使用 Chrome；即使没有 Chrome，也会用系统默认浏览器打开。
if [ -d "/Applications/Google Chrome.app" ]; then
  open -a "Google Chrome" "$page"
else
  open "$page"
fi
