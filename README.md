<h1><img src="./.github/capa.png" width="100%" alt="Monitoramento Escolar · Tecnologia educacional"></h1>

Protótipo de controle de acesso escolar com cadastro de alunos, reconhecimento facial e histórico de entradas. A interface em Next.js e TypeScript reúne a captura pela câmera e a consulta aos registros de acesso.

## Fluxo de acesso

| Tela | O que acontece |
| --- | --- |
| [Cadastro](app/register/page.tsx) · `/register` | O formulário associa a foto capturada aos dados do aluno. O Amazon Rekognition indexa o rosto e o Supabase armazena o cadastro e a imagem. |
| [Quiosque](app/kiosk/page.tsx) · `/kiosk` | A câmera captura uma imagem para comparação com os rostos cadastrados. A tela exibe o resultado da busca. |
| [Simulação](app/simulation/page.tsx) · `/simulation` | A demonstração alterna entre cadastro e reconhecimento e exibe as últimas tentativas de acesso. |

O [cadastro da simulação](app/actions/facial-auth-demo.ts) salva dados e fotos no Supabase sem indexar o rosto no Rekognition. Para testar o reconhecimento de ponta a ponta, o cadastro precisa passar por [`registerStudent`](app/actions/facial-auth.ts).

> **Privacidade**
>
> A simulação usa serviços externos e o código gera URLs públicas para as fotos. Use apenas dados fictícios e imagens sintéticas em um ambiente de testes isolado. Antes de qualquer uso em uma escola, revise a autenticação, as permissões de armazenamento e a retenção dos dados biométricos.

## Arquitetura

- **Interface** — React, Next.js, Tailwind CSS e React Webcam.
- **Reconhecimento** — as [ações do servidor](app/actions/facial-auth.ts) usam o SDK da AWS para indexar rostos e buscar correspondências.
- **Persistência** — o [esquema do Supabase](supabase-step1-tables.sql) separa os cadastros em `students` e os eventos em `access_logs`. As imagens ficam no Supabase Storage.

## Desenvolvimento local

1. Confira as [dependências e os scripts](package.json) antes de instalar. O `postinstall` executa `prisma generate`, mas o repositório não inclui um arquivo `schema.prisma`. Revise essa etapa herdada do projeto original.
2. Copie [`.env.local.template`](.env.local.template) para `.env.local`. Configure os serviços de teste e inclua `AWS_REKOGNITION_COLLECTION_ID`, exigida por [`env.mjs`](env.mjs). Use o mesmo identificador de coleção das ações do servidor. Mantenha as credenciais fora do Git.
3. Consulte a [visão geral do sistema](README-SISTEMA.md) e o [guia de configuração](QUICKSTART.md) para conferir os recursos do Supabase e do Rekognition.
4. Com as dependências e os serviços configurados, use `npm run verify` para checar as integrações e `npm run dev` para iniciar a aplicação. O script de verificação usa `node --env-file`, opção ausente na versão indicada em [`.nvmrc`](.nvmrc). O servidor de desenvolvimento escuta em todas as interfaces de rede.

## Origem e licença

A aplicação usa como base o [Taxonomy](https://github.com/shadcn/taxonomy), de shadcn. Consulte a [licença MIT](LICENSE.md) e a [documentação original do template](https://github.com/shadcn/taxonomy#readme).
