# Como publicar e manter o site sempre atualizado na Vercel

O site é estático (HTML, CSS, JS e imagens). Não precisa de servidor nem build.
Depois de publicado, o jeito de atualizar é sempre o mesmo:

## 1. Faça a alteração
Edite o que quiser (`index.html`, `js/app.js`, `css/styles.css`, imagens...).

## 2. Rode o script de versão
No terminal, dentro da pasta `roma-store`:

```bash
./atualizar.sh
```

Ele coloca `?v=DATA-HORA` nos links de CSS, JS e imagens. Assim, quando você
publicar, o navegador de quem já visitou o site baixa os arquivos novos em vez
de usar a versão antiga guardada no cache.

> Rode o script **todas as vezes** antes de publicar. Se editar só um texto,
> rode de novo mesmo assim — é ele que muda a versão.

## 3. Publique a pasta novamente na Vercel

Escolha **uma** das formas abaixo:

### Opção A — GitHub + Vercel (recomendado, publica sozinho)
1. Crie um repositório no GitHub e envie a pasta `roma-store` para lá.
2. Na Vercel, clique em **Add New > Project** e importe esse repositório.
3. Em **Framework Preset**, escolha **Other** (é site estático, sem build).
   - **Root Directory:** `roma-store` (se o repositório tiver a pasta acima) ou `./`.
   - **Build Command:** deixe vazio.
   - **Output Directory:** deixe vazio (ou `.`).
4. Clique em **Deploy**. O site fica em `https://seu-projeto.vercel.app`.
5. Para atualizar depois, dentro de `roma-store`:
   ```bash
   ./publicar.sh
   ```
   Esse script roda o `atualizar.sh`, faz o commit e envia para o GitHub.
   A Vercel detecta o push e publica em ~1 minuto, no mesmo endereço.

   (Se preferir manual: `./atualizar.sh`, `git add .`,
   `git commit -m "atualização"`, `git push`.)

### Opção B — Vercel CLI (publicar direto da pasta)
Precisa ter o Node.js instalado no computador:

```bash
npm i -g vercel
cd roma-store
vercel          # primeiro deploy (preview)
vercel --prod   # publicar em produção
```

Para atualizar depois: editar > `./atualizar.sh` > `vercel --prod`.

## Sobre o cache na Vercel
O arquivo `vercel.json` já está configurado:
- **HTML** sempre revalida (não fica preso em cache antigo);
- **CSS, JS e imagens** podem ficar em cache longo, porque o `./atualizar.sh`
  muda o endereço deles (`?v=...`) a cada atualização.

O arquivo `_headers` é só para Netlify/Cloudflare Pages; a Vercel ignora esse
arquivo e usa o `vercel.json`.
