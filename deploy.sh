#!/bin/bash
# Публикует изменения сайта: коммит всех изменений с датой и push в main.
# Запуск: ./deploy.sh   (или: bash deploy.sh)
set -e
cd "$(dirname "$0")"

if [ -z "$(git status --porcelain)" ]; then
  echo "Изменений нет — публиковать нечего."
  exit 0
fi

DATE="$(date '+%Y-%m-%d %H:%M')"
git add -A
git commit -m "Обновление сайта $DATE"
git push origin main

echo ""
echo "Готово! Сайт обновится через 1–2 минуты."
