# MERAXES — Estudo de Caso Técnico

Página estática de apresentação técnica do **MERAXES — Plataforma de Gestão Automotiva**, preparada para publicação independente no GitHub Pages.

## Arquivos

- `index.html` — estrutura semântica, conteúdo, navegação, diagrama vetorial e placeholders do showcase.
- `style.css` — identidade visual responsiva, sem frameworks ou dependências externas.

## Publicação no GitHub Pages

1. Crie um repositório separado para o estudo de caso.
2. Envie `index.html`, `style.css` e este `README.md` para a raiz do repositório.
3. No GitHub, acesse **Settings → Pages**.
4. Em **Build and deployment**, selecione **Deploy from a branch**.
5. Selecione a branch principal e a pasta `/ (root)`; salve.
6. Aguarde a publicação e valide a página em desktop e dispositivos móveis.

Não é necessário Node.js, build, workflow ou ferramenta de geração. O GitHub Pages serve os arquivos diretamente.

## Personalizações antes da publicação

### 1. Vídeo demonstrativo

Na seção `#showcase`, substitua o bloco `.showcase-video` pelo `iframe` de incorporação do vídeo ou por um elemento `<video>` com arquivo hospedado. Mantenha título, legenda e atributos de acessibilidade.

### 2. Capturas de tela

Substitua os três placeholders de `.screenshots-grid` por imagens reais do produto. Recomendações:

- use imagens anonimizadas;
- remova nomes, documentos, telefones, placas, valores e dados de clientes;
- não exponha URLs internas, tokens, chaves, identificadores de projeto ou detalhes de infraestrutura;
- prefira WebP ou AVIF otimizados e dimensões consistentes;
- use `alt` descritivo em cada imagem.

Se adicionar imagens ao repositório, crie uma pasta `assets/` e referencie os arquivos com caminhos relativos, por exemplo `assets/dashboard.webp`.

### 3. Conteúdo profissional

A assinatura foi preenchida como **Fábio M. Devita**, com links para LinkedIn e GitHub. Revise os links e o texto de contato antes da publicação.

## Decisões de implementação visual

- HTML5 semântico e CSS3 puro.
- Layout responsivo com breakpoints para tablet e dispositivos móveis.
- Navegação por âncoras e link para pular ao conteúdo.
- Diagrama arquitetural desenhado em HTML/CSS, sem dependência de imagem externa.
- Tipografia baseada em fontes de sistema; sem Google Fonts, bibliotecas JS, frameworks CSS ou trackers.
- Respeito à preferência `prefers-reduced-motion`.

## Critério de precisão técnica

O conteúdo foi preparado a partir da leitura do código-fonte e da consulta somente leitura à estrutura do banco. Ele distingue mecanismos existentes de aspectos que ainda exigem evolução ou homologação. Em particular, a habilitação de RLS e a quantidade de políticas não são apresentadas como prova isolada de isolamento multi-tenant efetivo. A autoridade do Tenant nas operações da vitrine pública deve continuar sendo tratada como uma frente de endurecimento.

A página é um estudo de caso técnico, não uma declaração de certificação, auditoria independente concluída ou garantia de segurança.

## Atualização

Ao evoluir o produto, revise os números estruturais do banco, os exemplos de regras de domínio, os módulos apresentados e o status das pendências de segurança para que o estudo de caso continue fiel à implementação vigente.