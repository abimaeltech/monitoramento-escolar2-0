# Sistema de Monitoramento Escolar

Sistema de controle de acesso biométrico usando reconhecimento facial para escolas.

## Stack Tecnológica

- Next.js 13 (App Router)
- Supabase (Auth + Database)
- AWS Rekognition (Reconhecimento Facial)
- Shadcn UI (Componentes)
- TypeScript

## Estrutura do Projeto

```
lib/
  supabase/
    client.ts      # Cliente Supabase (Client-Side)
    server.ts      # Cliente Supabase (Server-Side)
  aws.ts           # Cliente AWS Rekognition
  actions/
    face-auth.ts   # Server Action para reconhecimento facial

types/
  school.d.ts      # Tipos TypeScript (Student, AccessLog, Profile)

app/
  (dashboard)/
    kiosk/
      page.tsx     # Interface do quiosque de reconhecimento
  api/
    rekognition/   # APIs REST do Rekognition
```

## Configuração

### 1. Instalar Dependências

```bash
npm install
```

### 2. Configurar Supabase

Execute o script SQL em `supabase-schema.sql` no SQL Editor do Supabase para criar as tabelas.

### 3. Variáveis de Ambiente

O arquivo `.env.local` já está configurado com:

```env
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_SUPABASE_URL=sua-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-chave
AWS_REGION=us-east-2
AWS_ACCESS_KEY_ID=sua-chave
AWS_SECRET_ACCESS_KEY=sua-secret
AWS_REKOGNITION_COLLECTION_ID=escola-alunos-principal
```

### 4. Criar Coleção AWS Rekognition

```bash
aws rekognition create-collection --collection-id escola-alunos-principal --region us-east-2
```

## Uso

### Iniciar Servidor

```bash
npm run dev
```

Acesse: `http://localhost:3000/kiosk`

### Cadastrar Aluno

1. Insira o aluno na tabela `students` do Supabase
2. Use a API `/api/rekognition/index-face` para indexar a foto
3. Salve o `face_id` retornado no campo `aws_face_id` do aluno

### Reconhecimento Automático

O quiosque captura frames automaticamente a cada 3 segundos e identifica alunos com confiança acima de 95%.

## Funcionalidades

- Reconhecimento facial automático
- Registro de entrada/saída
- Histórico de acessos
- Interface em tempo real
- Logs detalhados com confiança da identificação

## APIs Disponíveis

- `POST /api/rekognition/detect-faces` - Detectar faces
- `POST /api/rekognition/index-face` - Cadastrar face
- `POST /api/rekognition/search-face` - Buscar face
- `POST /api/rekognition/compare-faces` - Comparar faces
- `DELETE /api/rekognition/delete-face` - Deletar face

## Próximos Passos

1. Implementar painel administrativo
2. Adicionar notificações para responsáveis
3. Relatórios de frequência
4. Dashboard com estatísticas
5. Integração com sistema escolar existente
