# 🚀 Guia Rápido de Configuração

## 1. Configure o Supabase

### 1.1. Obtenha as Credenciais
1. Acesse: https://supabase.com/dashboard
2. Selecione seu projeto (ou crie um novo)
3. Vá em **Settings** > **API**
4. Copie:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon/public key** → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **service_role key** (clique em "Reveal") → `SUPABASE_SERVICE_ROLE_KEY`

### 1.2. Crie o arquivo `.env.local`
```bash
# Copie o template
cp .env.local.template .env.local

# Edite e adicione suas credenciais do Supabase
```

### 1.3. Crie as Tabelas
Acesse: **SQL Editor** no Supabase e execute:

```sql
-- Tabela de Alunos
CREATE TABLE IF NOT EXISTS students (
  id BIGSERIAL PRIMARY KEY,
  nome TEXT NOT NULL,
  matricula TEXT UNIQUE NOT NULL,
  foto_url TEXT,
  aws_face_id TEXT UNIQUE,
  status TEXT DEFAULT 'active',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tabela de Logs de Acesso
CREATE TABLE IF NOT EXISTS access_logs (
  id BIGSERIAL PRIMARY KEY,
  student_id BIGINT REFERENCES students(id),
  timestamp TIMESTAMPTZ DEFAULT NOW(),
  confidence FLOAT,
  status TEXT DEFAULT 'success'
);

-- Índices
CREATE INDEX idx_students_matricula ON students(matricula);
CREATE INDEX idx_students_aws_face_id ON students(aws_face_id);
CREATE INDEX idx_access_logs_student_id ON access_logs(student_id);
CREATE INDEX idx_access_logs_timestamp ON access_logs(timestamp);

-- RLS
ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE access_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "service_role_students" ON students FOR ALL TO service_role USING (true);
CREATE POLICY "service_role_logs" ON access_logs FOR ALL TO service_role USING (true);
```

### 1.4. Crie o Bucket de Fotos
1. Vá em **Storage** no Supabase
2. Clique em **New bucket**
3. Nome: `student-photos`
4. Marque como **Public**
5. Clique em **Create bucket**

6. Configure as políticas do bucket:
   - Vá no bucket `student-photos`
   - Clique em **Policies**
   - Adicione estas políticas no SQL Editor:

```sql
-- Upload pelo service role
CREATE POLICY "service_role_upload" 
  ON storage.objects FOR INSERT 
  TO service_role 
  WITH CHECK (bucket_id = 'student-photos');

-- Leitura pública
CREATE POLICY "public_read" 
  ON storage.objects FOR SELECT 
  TO public 
  USING (bucket_id = 'student-photos');
```

## 2. Verifique a Configuração

```bash
npm run verify
```

Você deve ver todos os ✅ verdes!

## 3. Inicie o Servidor

```bash
npm run dev
```

## 4. Teste o Sistema

### Cadastrar Aluno
1. Acesse: http://localhost:3000/register
2. Preencha nome e matrícula
3. Capture a foto
4. Clique em "Cadastrar Aluno"

### Reconhecimento
1. Acesse: http://localhost:3000/kiosk
2. Posicione seu rosto na tela
3. Aguarde 3 segundos
4. Se reconhecer: Overlay verde com seus dados
5. Se não reconhecer: Borda vermelha pisca

## 5. Solução de Problemas

### "SUPABASE_SERVICE_ROLE_KEY is missing"
- Verifique se você copiou a chave correta do Supabase
- Certifique-se que o `.env.local` está na raiz do projeto
- Reinicie o servidor após alterar o `.env.local`

### "Nenhum rosto detectado"
- Melhore a iluminação
- Centralize o rosto
- Remova óculos escuros
- Aproxime-se da câmera

### "Erro ao conectar com AWS"
- Verifique as credenciais AWS no `.env.local`
- Confirme que a região está correta (us-east-1)
- Verifique se a collection existe: `npm run setup:aws`

### "Bucket not found"
- Confirme que o bucket `student-photos` existe no Supabase Storage
- Verifique se está marcado como público
- Confirme as políticas de acesso

## 6. Comandos Úteis

```bash
# Verificar configuração completa
npm run verify

# Criar/verificar collection AWS
npm run setup:aws

# Iniciar servidor de desenvolvimento
npm run dev

# Build para produção
npm run build

# Iniciar em produção
npm start
```

## ✅ Checklist de Configuração

- [ ] Arquivo `.env.local` criado com todas as variáveis
- [ ] Credenciais do Supabase adicionadas
- [ ] Tabelas `students` e `access_logs` criadas
- [ ] Bucket `student-photos` criado e público
- [ ] Políticas do bucket configuradas
- [ ] Collection AWS criada (`npm run setup:aws`)
- [ ] Verificação passou (`npm run verify`)
- [ ] Servidor rodando (`npm run dev`)
- [ ] Página de cadastro acessível
- [ ] Página de quiosque acessível

## 🎉 Pronto!

Sistema 100% funcional. Agora você pode:
- Cadastrar alunos em `/register`
- Reconhecer rostos em `/kiosk`
- Ver logs no Supabase Dashboard
