# 🚀 Guia de Deploy - Sistema de Monitoramento Escolar

## 📋 Índice
1. [Visão Geral](#visão-geral)
2. [Pré-requisitos](#pré-requisitos)
3. [Deploy no AWS Amplify](#deploy-no-aws-amplify)
4. [Configuração de Variáveis](#configuração-de-variáveis)
5. [Como Atualizar o Sistema](#como-atualizar-o-sistema)
6. [Domínio Personalizado](#domínio-personalizado)
7. [Custos Estimados](#custos-estimados)
8. [Troubleshooting](#troubleshooting)

---

## 🎯 Visão Geral

Este sistema pode ser hospedado na **AWS Amplify**, que oferece:

✅ Deploy automático ao fazer `git push`  
✅ SSL grátis (HTTPS automático)  
✅ Suporte nativo a Next.js 13 com App Router  
✅ CI/CD integrado com GitHub  
✅ Custo baixo: R$ 30-100/mês  
✅ Free Tier: Primeiro ano quase grátis  

---

## 📦 Pré-requisitos

Antes de começar, você precisa:

- [ ] Conta no GitHub (github.com)
- [ ] Conta na AWS (aws.amazon.com)
- [ ] Supabase configurado e funcionando
- [ ] AWS Rekognition Collection criada
- [ ] Git instalado no computador

---

## 🚀 Deploy no AWS Amplify

### Passo 1: Colocar Código no GitHub

```powershell
# No diretório do projeto
cd C:\Users\Usuário\OneDrive\Documentos\projetoseguracaescola\monitoramento-escolar

# Verificar status do Git
git status

# Se ainda não foi inicializado:
git init
git add .
git commit -m "Deploy inicial - Sistema de Monitoramento Escolar"

# Criar repositório no GitHub:
# 1. Acesse https://github.com/new
# 2. Nome: monitoramento-escolar
# 3. Tipo: Private (recomendado para escolas)
# 4. Não inicialize com README (já temos)

# Conectar ao GitHub
git remote add origin https://github.com/SEU-USUARIO/monitoramento-escolar.git
git branch -M main
git push -u origin main
```

---

### Passo 2: Conectar ao AWS Amplify

1. **Acesse o Console AWS:**
   - URL: https://console.aws.amazon.com/amplify
   - Faça login com sua conta AWS

2. **Criar Nova Aplicação:**
   - Clique em **"New app"** (canto superior direito)
   - Selecione **"Host web app"**

3. **Conectar GitHub:**
   - Escolha **"GitHub"**
   - Clique em **"Continue"**
   - Autorize o acesso da AWS ao seu GitHub
   - Selecione o repositório: `monitoramento-escolar`
   - Branch: `main`
   - Clique em **"Next"**

4. **Configurar Build:**
   - App name: `Monitoramento Escolar`
   - O Amplify detectará automaticamente que é Next.js
   - O arquivo `amplify.yml` já está configurado
   - Clique em **"Next"**

---

### Passo 3: Configurar Variáveis de Ambiente

⚠️ **IMPORTANTE:** Sem essas variáveis, o sistema NÃO funcionará!

Na tela de configuração, clique em **"Advanced settings"** e adicione:

```bash
# ========================================
# AWS REKOGNITION (Reconhecimento Facial)
# ========================================
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=AKIA****************
AWS_SECRET_ACCESS_KEY=****************************************
AWS_REKOGNITION_COLLECTION_ID=escola-faces

# ========================================
# SUPABASE (Banco de Dados)
# ========================================
NEXT_PUBLIC_SUPABASE_URL=https://*******.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ*********
SUPABASE_SERVICE_ROLE_KEY=eyJ*********

# ========================================
# APP (Atualize depois do primeiro deploy)
# ========================================
NEXT_PUBLIC_APP_URL=https://main.d1234abcd.amplifyapp.com
```

**📝 Onde encontrar cada credencial:**

#### AWS Rekognition:
1. AWS Console → IAM → Users
2. Crie usuário: `escola-rekognition-user`
3. Permissões: `AmazonRekognitionFullAccess`
4. Crie Access Key → Copie e salve

#### Supabase:
1. https://supabase.com/dashboard
2. Selecione seu projeto
3. Settings → API
4. Copie: Project URL, anon public, service_role

---

### Passo 4: Iniciar Deploy

1. Clique em **"Save and deploy"**
2. Aguarde 5-10 minutos (primeiro build é mais lento)
3. Acompanhe o progresso em tempo real

**Status do Deploy:**
- ⏳ Provision (preparando ambiente)
- ⏳ Build (compilando aplicação)
- ⏳ Deploy (publicando)
- ✅ Verify (testando)

---

### Passo 5: Atualizar URL do App

⚠️ **Passo crítico após o primeiro deploy:**

1. Copie a URL gerada (ex: `https://main.d1v3b4k5l6m7n8.amplifyapp.com`)
2. Vá em **App settings** → **Environment variables**
3. Edite a variável `NEXT_PUBLIC_APP_URL`
4. Cole a URL real
5. Clique em **"Save"**
6. No menu lateral, clique em **"Redeploy this version"**

✅ Aguarde mais 3-5 minutos e seu sistema estará pronto!

---

## 🔄 Como Atualizar o Sistema

### Método 1: Push no GitHub (Recomendado)

```powershell
# 1. Faça alterações no código localmente
# 2. Teste com:
npm run dev

# 3. Commit as mudanças
git add .
git commit -m "Descrição clara das alterações"

# 4. Push para o GitHub
git push origin main

# 5. AWS Amplify detecta automaticamente e faz deploy em 3-5 minutos!
```

**Acompanhar Deploy:**
1. Acesse AWS Amplify Console
2. Veja o histórico em tempo real
3. Receba notificação quando terminar

---

### Método 2: Deploy Manual

Se precisar fazer deploy de uma branch específica:

```powershell
# Deploy de branch de desenvolvimento
git checkout -b dev
git push origin dev

# No Amplify Console:
# 1. App settings → General → Connect branch
# 2. Selecione "dev"
# 3. Configure a mesma forma
# 4. Agora tem 2 ambientes:
#    - https://main.xxx.amplifyapp.com (produção)
#    - https://dev.xxx.amplifyapp.com (teste)
```

---

### Rollback (Voltar Versão Anterior)

Se algo der errado:

**Via Console AWS (Mais Fácil):**
1. AWS Amplify Console → Seu App
2. Clique em **"Deployments"** no menu lateral
3. Encontre o deploy anterior que funcionava
4. Clique no botão **"Redeploy this version"**
5. ✅ Sistema volta ao estado anterior em 2-3 minutos

**Via Git:**
```powershell
# Ver histórico de commits
git log --oneline

# Reverter último commit
git revert HEAD
git push origin main

# Ou voltar para commit específico
git reset --hard abc1234
git push origin main --force
```

---

## 🌐 Domínio Personalizado

### Opção 1: Usar Domínio Existente

Se você tem `escola-segura.com.br`:

1. **No AWS Amplify:**
   - App settings → Domain management
   - Clique em **"Add domain"**
   - Digite: `escola-segura.com.br`
   - Clique em **"Configure domain"**

2. **Registros DNS Fornecidos:**
   ```
   Type: CNAME
   Name: www
   Value: main.d1v3b4k5l6m7n8.amplifyapp.com

   Type: CNAME
   Name: @
   Value: main.d1v3b4k5l6m7n8.amplifyapp.com
   ```

3. **No Seu Provedor de Domínio:**
   - Acesse painel (Registro.br, GoDaddy, etc.)
   - Vá em DNS / Zona DNS
   - Adicione os registros CNAME acima
   - Salve

4. **Aguarde Propagação:**
   - Tempo: 1-48 horas (geralmente 1-2h)
   - Verifique: https://www.whatsmydns.net/
   - SSL será configurado automaticamente

---

### Opção 2: Comprar Domínio na AWS

1. AWS Console → Route 53
2. **"Register domain"**
3. Busque: `escola-segura.com.br`
4. Custo: ~R$ 50/ano
5. Complete o registro
6. No Amplify, adicione o domínio (ele configura tudo sozinho!)

---

### Configuração Recomendada de Subdomínios

```
escola-segura.com.br           → App principal
www.escola-segura.com.br       → Redireciona para acima
admin.escola-segura.com.br     → Painel administrativo
kiosk.escola-segura.com.br     → Quiosque biométrico
api.escola-segura.com.br       → API (se separar no futuro)
```

---

## 💰 Custos Estimados

### AWS Amplify Hosting

| Item | Custo | Detalhes |
|------|-------|----------|
| **Build** | R$ 0,05/min | ~5min/deploy = R$ 0,25 |
| **Hosting** | R$ 0,75/GB | 15GB grátis/mês |
| **Requests** | R$ 0,15/10k | 200k grátis/mês |
| **SSL** | GRÁTIS | Certificado automático |
| **Bandwidth** | R$ 0,75/GB | Primeiros 15GB grátis |

---

### Estimativa para Uma Escola

**Cenário: 500 alunos, 50 acessos/dia, 10 deploys/mês**

```
Build: 10 × R$ 0,25 = R$ 2,50
Hosting: ~5GB = GRÁTIS (dentro do free tier)
Requests: ~1.500/dia × 30 = 45k = GRÁTIS
Bandwidth: ~3GB = GRÁTIS
SSL: GRÁTIS

TOTAL AMPLIFY: R$ 2,50 - R$ 30/mês
```

---

### AWS Rekognition

| Operação | Custo | Uso Estimado (500 alunos) |
|----------|-------|---------------------------|
| **IndexFaces** | R$ 5,00/1000 | 500 faces = R$ 2,50 |
| **SearchFaces** | R$ 5,00/1000 | 1.500/mês = R$ 7,50 |

**TOTAL REKOGNITION: ~R$ 10/mês**

---

### Supabase

- **Plano Grátis:** Até 500MB, 2GB bandwidth
- **Suficiente para:** ~1.000 alunos com fotos
- **Custo:** R$ 0

---

### 💰 CUSTO TOTAL MENSAL

```
AWS Amplify:     R$ 2,50 - R$ 30
AWS Rekognition: R$ 10 - R$ 20
Supabase:        R$ 0
─────────────────────────────
TOTAL:           R$ 30 - R$ 100/mês
```

**🎁 Free Tier AWS (12 meses):**
- 1.000 minutos de build grátis
- 15GB hosting grátis
- 5.000 operações Rekognition grátis

**= Primeiro ano praticamente GRÁTIS!**

---

## 🚨 Troubleshooting

### Problema 1: Build Falhando

**Sintoma:** Deploy termina com erro vermelho

**Soluções:**

```powershell
# 1. Teste o build localmente primeiro
npm install
npm run build

# Se funcionar localmente, verifique:
# - Variáveis de ambiente no Amplify
# - package.json tem todas as dependências
# - Arquivo amplify.yml está correto

# 2. Veja os logs no Amplify Console
# - Clique no deploy falhado
# - Vá em "Build logs"
# - Procure linhas vermelhas com "ERROR"

# 3. Erros comuns:
# - "Module not found" → Falta dependência no package.json
# - "Environment variable missing" → Adicione no Amplify
# - "Build exceeded timeout" → Aumente timeout nas settings
```

---

### Problema 2: Erro 500 em Produção

**Sintoma:** Site carrega mas dá erro interno

**Diagnóstico:**

1. **Veja logs em tempo real:**
   - Amplify Console → Monitoring → Logs
   - Procure por erros de runtime

2. **Verifique variáveis de ambiente:**
   ```
   Error: Missing SUPABASE_SERVICE_ROLE_KEY
   Error: AWS credentials not configured
   ```

3. **Teste API routes:**
   - Acesse `seu-dominio.com/api/health`
   - Veja se retorna 200 OK

**Solução:**
- Adicione variáveis faltantes
- Clique em "Redeploy"

---

### Problema 3: Reconhecimento Facial Não Funciona

**Sintoma:** Cadastro funciona mas reconhecimento falha

**Checklist:**

```powershell
# 1. Verifique se a Collection existe
# No AWS Console → Rekognition → Collections
# Deve aparecer: escola-faces

# 2. Teste as credenciais localmente
# No .env.local, adicione as mesmas credenciais da AWS
npm run dev
# Teste cadastro e reconhecimento

# 3. Verifique permissões IAM
# O usuário AWS precisa:
# - rekognition:IndexFaces
# - rekognition:SearchFacesByImage
# - rekognition:CreateCollection

# 4. Confirme região
# AWS_REGION deve ser a mesma onde criou a Collection
```

---

### Problema 4: Imagens Não Carregam

**Sintoma:** Fotos dos alunos aparecem quebradas

**Solução:**

1. **Verifique Storage do Supabase:**
   ```sql
   -- No Supabase SQL Editor:
   SELECT * FROM storage.buckets WHERE name = 'student-photos';
   ```

2. **Confirme permissões do bucket:**
   - Supabase Dashboard → Storage
   - Bucket `student-photos` deve ser **público**
   - Policies devem permitir SELECT

3. **Teste URL diretamente:**
   - Copie URL de uma foto
   - Cole no navegador
   - Se der 403/404, é problema de permissão

---

### Problema 5: Domínio Não Resolve

**Sintoma:** Domínio personalizado não funciona após 48h

**Solução:**

```powershell
# 1. Teste resolução DNS
nslookup escola-segura.com.br

# 2. Verifique no provedor de domínio
# - Registros CNAME estão corretos?
# - Valores copiados exatamente do Amplify?

# 3. Limpe cache DNS local
ipconfig /flushdns

# 4. No Amplify Console
# - Domain management
# - Status deve ser "Available" (verde)
# - Se vermelho, delete e adicione novamente

# 5. Aguarde mais 2-4 horas
# Propagação DNS pode levar até 48h
```

---

### Problema 6: Deploy Muito Lento

**Sintoma:** Build demora mais de 15 minutos

**Otimizações:**

```yaml
# No amplify.yml, adicione cache:
version: 1
frontend:
  phases:
    preBuild:
      commands:
        - npm ci # Mais rápido que npm install
    build:
      commands:
        - npm run build
  artifacts:
    baseDirectory: .next
    files:
      - '**/*'
  cache:
    paths:
      - node_modules/**/*
      - .next/cache/**/*
      - .contentlayer/**/* # Adicione isto
```

---

## 📊 Monitoramento e Logs

### Ver Logs em Tempo Real

1. **AWS Amplify Console:**
   - Monitoring → Logs
   - Filtre por tipo: Error, Warning, Info

2. **CloudWatch (logs detalhados):**
   - AWS Console → CloudWatch → Logs
   - Log group: `/aws/amplify/seu-app-id`

---

### Configurar Alertas

**Receber email quando houver erro:**

1. Amplify Console → Notifications
2. Clique em **"Add notification"**
3. Configure:
   - Event: Build fails
   - Email: seu-email@escola.com.br
4. Salve

---

### Métricas Importantes

**No Amplify Dashboard você vê:**
- 📊 Número de requests/dia
- ⚡ Tempo de resposta médio
- ❌ Taxa de erros
- 💾 Bandwidth utilizado
- 🚀 Deploys por dia

---

## 🔐 Segurança e Boas Práticas

### Checklist de Segurança

- [ ] `.env.local` está no `.gitignore`
- [ ] Variáveis de ambiente só no Amplify Console
- [ ] Usuário IAM tem apenas permissões necessárias
- [ ] MFA ativado na conta AWS
- [ ] Repositório GitHub é privado
- [ ] SSL/HTTPS está ativo (automático no Amplify)
- [ ] Backups mensais do Supabase
- [ ] AWS Budget Alert configurado (R$ 200/mês)

---

### Rotação de Credenciais

**A cada 90 dias:**

```powershell
# 1. Crie nova Access Key no AWS IAM
# 2. No Amplify, atualize:
#    - AWS_ACCESS_KEY_ID
#    - AWS_SECRET_ACCESS_KEY
# 3. Redeploy
# 4. Delete a Access Key antiga no IAM
```

---

### Backup

**Código (Git):**
- ✅ Já está no GitHub
- Considere branch de backup mensal

**Banco de Dados (Supabase):**
```sql
-- Export mensal via Supabase Dashboard:
-- Database → Backups → Create backup
-- Download do SQL
```

**Collection Rekognition:**
```powershell
# Não há export direto, mas você tem as fotos no Supabase
# Em caso de perda, re-indexe usando script:
npm run reindex-faces
```

---

## 📞 Suporte e Recursos

### Documentação Oficial

- **AWS Amplify:** https://docs.amplify.aws/
- **Next.js Deploy:** https://nextjs.org/docs/deployment
- **Supabase Docs:** https://supabase.com/docs
- **AWS Rekognition:** https://docs.aws.amazon.com/rekognition/

---

### Comandos Úteis

```powershell
# ========================================
# DESENVOLVIMENTO LOCAL
# ========================================

# Instalar dependências
npm install

# Iniciar dev server
npm run dev

# Build de produção (teste antes de deploy)
npm run build
npm run start

# Limpar cache
rm -rf .next node_modules
npm install


# ========================================
# GIT E DEPLOY
# ========================================

# Ver status
git status

# Commit e push (dispara deploy)
git add .
git commit -m "Descrição"
git push origin main

# Ver histórico
git log --oneline

# Criar branch de desenvolvimento
git checkout -b dev
git push origin dev


# ========================================
# VERIFICAÇÃO PRÉ-DEPLOY
# ========================================

# Verificar se build passa
npm run build

# Verificar tipos TypeScript
npx tsc --noEmit

# Verificar lint
npm run lint


# ========================================
# SUPABASE
# ========================================

# Testar conexão
npm run test:supabase

# Ver dados
# Acesse: https://supabase.com/dashboard
```

---

## 🎯 Checklist Final de Deploy

### Antes do Deploy

- [ ] Código testado localmente
- [ ] Build passa sem erros: `npm run build`
- [ ] Arquivo `amplify.yml` criado
- [ ] `.gitignore` inclui `.env.local`
- [ ] Repositório criado no GitHub
- [ ] Código está no GitHub: `git push origin main`
- [ ] Supabase funcionando
- [ ] AWS Rekognition Collection criada
- [ ] Credenciais AWS anotadas
- [ ] Credenciais Supabase anotadas

---

### Durante o Deploy

- [ ] GitHub conectado ao Amplify
- [ ] Todas as variáveis de ambiente configuradas
- [ ] Primeiro deploy concluído
- [ ] `NEXT_PUBLIC_APP_URL` atualizado com URL real
- [ ] Redeploy feito após atualizar URL

---

### Após o Deploy

- [ ] Acesso à página inicial funciona
- [ ] Login funciona
- [ ] Cadastro de aluno funciona
- [ ] Upload de foto funciona
- [ ] Reconhecimento facial funciona
- [ ] Dashboard carrega dados
- [ ] SSL/HTTPS está ativo
- [ ] Domínio personalizado configurado (se aplicável)
- [ ] Notificações de deploy configuradas

---

## 🎓 Para a Apresentação

### Se já hospedou:

✅ Mostre o domínio ao vivo  
✅ Demonstre cadastro em tempo real  
✅ Mostre reconhecimento facial funcionando  
✅ Mostre logs no dashboard  
✅ Explique o sistema de deploy automático  

### Se ainda vai hospedar:

⚡ **Quick Deploy (30 minutos):**

1. GitHub: 10 min
2. Amplify setup: 10 min
3. Deploy inicial: 10 min

⚡ Use a URL temporária do Amplify  
⚡ Domínio pode configurar depois  

---

## 📝 Notas Importantes

⚠️ **NUNCA commite o arquivo `.env.local`**  
⚠️ **Sempre teste localmente antes de fazer push**  
⚠️ **Faça backup mensal do banco de dados**  
⚠️ **Configure alertas de custo na AWS**  
⚠️ **Mantenha as credenciais seguras**  

---

## 🎉 Conclusão

Com este guia, você tem tudo para:

✅ Hospedar o sistema na AWS  
✅ Atualizar automaticamente com git push  
✅ Configurar domínio próprio  
✅ Monitorar custos e performance  
✅ Resolver problemas comuns  

**Custo total:** R$ 30-100/mês  
**Primeiro ano:** Quase grátis com Free Tier  
**Manutenção:** Mínima (deploy automático)  

**Boa sorte! 🚀**

---

**Última atualização:** 3 de dezembro de 2025  
**Versão:** 1.0.0
