#!/usr/bin/env bash
# ROMA STORE — publica uma atualização no GitHub (e a Vercel atualiza sozinha).
# Uso: ./publicar.sh
set -euo pipefail
cd "$(dirname "$0")"

if ! git remote get-url origin >/dev/null 2>&1; then
  echo "GitHub ainda não configurado."
  echo "Crie um repositório VAZIO no GitHub e rode uma vez:"
  echo "  git remote add origin https://github.com/SEU-USUARIO/SEU-REPO.git"
  echo "  git push -u origin main"
  exit 1
fi

./atualizar.sh

git add -A
if git diff --cached --quiet; then
  echo "Nenhuma alteração nova para publicar."
  exit 0
fi

git commit -m "Atualização do site $(date '+%d/%m/%Y %H:%M')"
git push -u origin HEAD

echo "Publicado! A Vercel vai atualizar o site automaticamente em instantes."
