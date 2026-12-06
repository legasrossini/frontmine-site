# FrontMine: Cold War — site estático

Abra index.html no Chrome/Edge. A central fica em desenvolvimento.html. Não é necessário instalar Node, servidor ou banco. Mantenha os arquivos e assets juntos. O site usa fontes externas do Google com fallback local.

## Atualizar sem mexer no layout
Edite somente dados.js: updated (data do relatório), phase, military (total, implemented, partial, validated, version, installed), core, modules, roadmap, backlog e updates. Acrescente a novidade no início de updates. group aceita military, core ou world. A porcentagem do Military e da homologação é calculada automaticamente; não é previsão de prazo. Não use percentuais globais sem uma matriz de todo o projeto.
Quando a beta estiver disponível, atualize access.public, message, download, server e community. Revise o texto de teste e o aviso de lançamento conforme a situação real. O formulário de relato só baixa um TXT local; não envia dados.

## GitHub Pages
1. Crie um repositório separado, por exemplo frontmine-site (público para hospedagem gratuita). Não use o repositório privado de desenvolvimento nem publique JARs, configurações privadas ou logs.
2. Extraia o ZIP e envie o conteúdo da pasta (index.html na raiz, junto de desenvolvimento.html, CSS, JS e assets).
3. No GitHub, Settings > Pages > Build and deployment > Source: Deploy from a branch. Selecione main / (root), Save.
4. Abra a URL informada pelo GitHub Pages, normalmente https://SEU-USUARIO.github.io/frontmine-site/.
5. Para atualizar o site, faça commit apenas dos arquivos alterados. Não foi realizado nenhum push ou publicação nesta entrega.

## Notas
Identidade visual original preservada, com áudio opcional, navegação para a central e revisão de bônus provisórios. Histórico original mantido no diário. Progresso baseado no checkpoint b355b1f de 06/12/2026 às 19h09; 35/94 implementados, 59 parciais, 24 homologados. O site inteiro ainda não tem percentual oficial. Nenhum endereço de servidor ou download foi inventado.
