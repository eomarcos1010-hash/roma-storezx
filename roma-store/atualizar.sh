#!/usr/bin/env bash
# ROMA STORE — atualiza a versão dos arquivos para furar o cache do navegador.
# Rode este script sempre antes de publicar/atualizar o site:
#   ./atualizar.sh
# Ele adiciona/troca ?v=DATA-HORA em CSS, JS e imagens locais.

set -euo pipefail
cd "$(dirname "$0")"

VERSAO="$(date +%Y%m%d%H%M%S)"

python3 - "$VERSAO" <<'PY'
import re
import sys

versao = sys.argv[1]

def versionar(texto):
    # Arquivos locais (css/js/imagens) com ou sem ?v=... já existente.
    padrao = re.compile(
        r'((?:assets/|css/|js/)[A-Za-z0-9_./ -]+?\.(?:webp|png|jpe?g|gif|svg|ico|css|js))(?:\?v=[^"\'\s,)]+)?'
    )
    return padrao.sub(lambda m: f'{m.group(1)}?v={versao}', texto)

with open('index.html', encoding='utf-8') as f:
    html = f.read()

# Não mexe em comentários HTML (<!-- ... -->)
partes = re.split(r'(<!--.*?-->)', html, flags=re.S)
for i in range(0, len(partes), 2):
    partes[i] = versionar(partes[i])
with open('index.html', 'w', encoding='utf-8') as f:
    f.write(''.join(partes))

with open('js/app.js', encoding='utf-8') as f:
    js = f.read()
with open('js/app.js', 'w', encoding='utf-8') as f:
    f.write(versionar(js))

# Referências url(...) locais dentro do CSS (caso existam no futuro).
with open('css/styles.css', encoding='utf-8') as f:
    css = f.read()
css_novo = re.sub(
    r'url\((["\']?)(assets/[^"\')?]+?\.(?:webp|png|jpe?g|gif|svg))(?:\?v=[^"\')]+)?\1\)',
    lambda m: f'url({m.group(1)}{m.group(2)}?v={versao}{m.group(1)})',
    css,
)
if css_novo != css:
    with open('css/styles.css', 'w', encoding='utf-8') as f:
        f.write(css_novo)

print(f'Versão aplicada: {versao}')
PY
