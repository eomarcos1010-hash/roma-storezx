#!/usr/bin/env bash
# ROMA STORE — publica as alterações desta pasta no GitHub.
# A Vercel está ligada ao repositório e atualiza o site sozinha após o push.
# Uso: ./publicar.sh
set -euo pipefail
cd "$(dirname "$0")"

REPO_URL="git@github.com:eomarcos1010-hash/roma-storezx.git"
BRANCH="main"

./atualizar.sh

TMP="$(mktemp -d /tmp/roma-store-deploy.XXXXXX)"
trap 'rm -rf "$TMP"' EXIT

git clone --depth 1 --branch "$BRANCH" "$REPO_URL" "$TMP" >/dev/null 2>&1
mkdir -p "$TMP/roma-store"
rsync -a --delete --exclude '.git' --exclude '_preview.html' ./ "$TMP/roma-store/"

cd "$TMP"
git config user.name "Roma Store"
git config user.email "roma-store@users.noreply.github.com"
git add -A

if git diff --cached --quiet; then
  echo "Nenhuma alteração nova para publicar."
  exit 0
fi

git commit -m "Atualização do site $(date '+%d/%m/%Y %H:%M')" >/dev/null
git push origin "$BRANCH"

echo "Publicado! A Vercel vai atualizar o site sozinha em instantes."
