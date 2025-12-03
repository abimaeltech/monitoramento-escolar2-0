# Sistema de Reconhecimento Facial - Configuração

## ✅ Arquivos Criados

1. **`app/actions/facial-auth.ts`** - Server Actions com AWS Rekognition
2. **`app/register/page.tsx`** - Página de cadastro de alunos
3. **`app/kiosk/page.tsx`** - Página de reconhecimento em tempo real

## 🔧 Variáveis de Ambiente Necessárias

Adicione ao seu arquivo `.env.local`:

```env
# AWS Rekognition
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=sua_access_key
AWS_SECRET_ACCESS_KEY=sua_secret_key

# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://seu-projeto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua_anon_key
SUPABASE_SERVICE_ROLE_KEY=sua_service_role_key
```

## 🗄️ Estrutura do Banco de Dados (Supabase)

Execute no SQL Editor do Supabase:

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

-- Índices para performance
CREATE INDEX idx_students_matricula ON students(matricula);
CREATE INDEX idx_students_aws_face_id ON students(aws_face_id);
CREATE INDEX idx_access_logs_student_id ON access_logs(student_id);
CREATE INDEX idx_access_logs_timestamp ON access_logs(timestamp);

-- Políticas RLS (Row Level Security)
ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE access_logs ENABLE ROW LEVEL SECURITY;

-- Permitir leitura pública para o service role
CREATE POLICY "Allow service role full access to students"
  ON students FOR ALL
  TO service_role
  USING (true);

CREATE POLICY "Allow service role full access to access_logs"
  ON access_logs FOR ALL
  TO service_role
  USING (true);
```

## 📦 Bucket do Supabase Storage

1. Acesse o Supabase Dashboard
2. Vá em **Storage**
3. Crie um bucket chamado: `student-photos`
4. Configure como **público** (para permitir acesso às URLs)
5. Defina políticas:

```sql
-- Permitir upload pelo service role
CREATE POLICY "Allow service role to upload"
  ON storage.objects FOR INSERT
  TO service_role
  WITH CHECK (bucket_id = 'student-photos');

-- Permitir leitura pública
CREATE POLICY "Allow public read"
  ON storage.objects FOR SELECT
  TO public
  USING (bucket_id = 'student-photos');
```

## ☁️ Configuração da AWS Rekognition

1. **Criar Collection:**
```bash
aws rekognition create-collection \
  --collection-id escola-alunos-principal \
  --region us-east-1
```

2. **Verificar Collection:**
```bash
aws rekognition list-collections --region us-east-1
```

## 🚀 Como Usar

### Cadastro de Aluno
1. Acesse: `http://localhost:3000/register`
2. Preencha nome e matrícula
3. Clique em "Abrir Câmera"
4. Posicione o rosto no círculo verde
5. Clique em "Capturar"
6. Clique em "Cadastrar Aluno"

### Quiosque de Reconhecimento
1. Acesse: `http://localhost:3000/kiosk`
2. A câmera inicia automaticamente
3. A cada 3 segundos captura e analisa um frame
4. Se reconhecer: Overlay verde com foto e nome por 3 segundos
5. Se não reconhecer: Borda vermelha pisca brevemente

## 🎨 Recursos Implementados

### Server Actions (`facial-auth.ts`)
- ✅ `registerStudent()` - Cadastra aluno com validação
- ✅ `recognizeStudent()` - Reconhece rosto em tempo real
- ✅ Upload automático para Supabase Storage
- ✅ Indexação no AWS Rekognition
- ✅ Registro de logs de acesso
- ✅ Tratamento completo de erros

### Página de Cadastro
- ✅ Webcam integrada com react-webcam
- ✅ Preview da foto capturada
- ✅ Validação de campos
- ✅ Feedback visual (sucesso/erro)
- ✅ Interface limpa com Shadcn UI
- ✅ Loading states

### Página Quiosque
- ✅ Tela cheia com webcam
- ✅ Reconhecimento automático a cada 3s
- ✅ Overlay verde animado para sucesso
- ✅ Borda vermelha piscante para não reconhecido
- ✅ Indicador de status em tempo real
- ✅ Guia visual (círculo central)

## 🐛 Troubleshooting

### "Nenhum rosto detectado"
- Melhore a iluminação
- Aproxime o rosto da câmera
- Remova óculos escuros ou chapéus
- Centralize o rosto no círculo

### "Erro ao conectar com AWS"
- Verifique as credenciais no `.env.local`
- Confirme que a collection existe
- Verifique o IAM role e permissões

### "Erro no upload da foto"
- Verifique as credenciais do Supabase
- Confirme que o bucket `student-photos` existe
- Verifique as políticas RLS

## 📊 Próximos Passos (Futuras Melhorias)

- [ ] Dashboard com estatísticas
- [ ] Relatório de acessos por período
- [ ] Sistema de notificações para pais
- [ ] Exportação de relatórios em PDF
- [ ] Gestão de horários de entrada/saída
- [ ] Detecção de múltiplos rostos simultâneos
- [ ] Modo offline com sincronização posterior

## 🔐 Segurança

- Service Role Key deve estar apenas no `.env.local` (nunca no código)
- RLS habilitado em todas as tabelas
- Validação de matrícula única
- Threshold de confiança: 90%
- Logs de todos os acessos

## 📝 Notas Técnicas

- Next.js 15 com App Router
- React Server Actions para backend
- AWS SDK v3 (modular)
- Supabase para storage e database
- Shadcn UI para componentes
- TailwindCSS para estilização
- TypeScript para type safety
