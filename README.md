# Ampulheta Zen

Jogo sensorial em português com três temas, sprites extraídos das ilustrações fornecidas, gravação de ondas do mar fornecida pela usuária, reproduzida em loop nos três temas. Sem bibliotecas externas, contas ou coleta de dados. O áudio começa somente após tocar no botão Ativar som. As ilustrações são estáticas; os sprites sobrepostos têm movimento independente.

## Publicar no GitHub Pages
1. Crie um repositório (ex.: `ampulheta-zen`). Para GitHub Pages em conta gratuita, use repositório público.
2. Extraia o ZIP e envie **todos os arquivos e a pasta assets** para a raiz do repositório (não envie o ZIP fechado nem crie uma pasta extra).
3. Em Settings > Pages > Build and deployment, selecione Deploy from a branch, branch main, pasta /(root), e Save.
4. Abra a URL exibida em Settings > Pages. O endereço normalmente é https://SEU-USUARIO.github.io/ampulheta-zen/.
5. No Chrome Android, abra o jogo, toque em Instalar app ou use o menu do navegador > Adicionar à tela inicial. No iPhone, Safari > Compartilhar > Adicionar à Tela de Início.

## Teste local
Execute `python -m http.server 8000` na raiz e abra http://localhost:8000. A instalação PWA requer HTTPS (GitHub Pages) ou localhost. O jogo fica disponível offline após o service worker terminar o primeiro cache. Para atualizar arquivos em uma versão futura, altere o nome CACHE em sw.js.

## Controles
- Deslizar: libera partículas sem interromper o som ambiente.
- Dispersar/Atrair: muda a força aplicada pelo toque.
- Inverter: inverte o fluxo animado.
- Respirar: ciclo visual opcional de 4 s inspirando e 6 s expirando, sem prender o ar.
- Recomeçar: reinicia partículas.

As imagens fornecidas são usadas como fundo fixo, e 18 recortes de sprites com transparência foram preparados como recursos gráficos. O arquivo assets/ocean-waves-v3.mp3 é incluído no cache offline. Verifique a licença da gravação antes de publicar.

## Versão 3 — correção de áudio
O áudio foi normalizado para aproximadamente -18 LUFS, com volume inicial de 80%. A gravação original continua na pasta assets. Toque em Ativar som para iniciar. Se estiver atualizando uma instalação antiga, publique todos os arquivos novos, recarregue a página e, se necessário, limpe o cache do site ou reinstale a PWA.
