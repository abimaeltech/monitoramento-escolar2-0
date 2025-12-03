# 📱 Guia de Teste no iPhone

## ✅ Melhorias Implementadas para Mobile

### 1. Resolução da Câmera
- ✅ Qualidade máxima (1920x1080 ideal)
- ✅ `facingMode: "user"` para câmera frontal
- ✅ Qualidade JPEG 100% (1.0)

### 2. Interface Mobile-Friendly
- ✅ Viewport otimizado para mobile
- ✅ Guia visual (círculo verde) para posicionamento do rosto
- ✅ Botões grandes e fáceis de tocar
- ✅ Layout responsivo

### 3. Mensagens Claras
- ✅ Feedback visual do status
- ✅ Instruções de posicionamento
- ✅ Dicas de iluminação

## 🚀 Como Testar no iPhone

### Opção 1: Acessar via Rede Local

1. **Descobrir o IP do seu PC:**
   ```powershell
   ipconfig
   ```
   Procure por "IPv4 Address" (ex: 192.168.1.100)

2. **No iPhone, abra o Safari:**
   ```
   http://SEU_IP:3000/admin/register-face
   ```
   Exemplo: `http://192.168.1.100:3000/admin/register-face`

3. **Permitir acesso à câmera** quando solicitado

### Opção 2: Usar Túnel (Recomendado)

1. **Instalar ngrok:**
   ```powershell
   # Baixe em: https://ngrok.com/download
   # Ou via winget:
   winget install --id=ngrok.ngrok -e
   ```

2. **Criar túnel:**
   ```powershell
   ngrok http 3000
   ```

3. **Copiar a URL gerada** (ex: `https://abc123.ngrok.io`)

4. **No iPhone, acessar:**
   ```
   https://abc123.ngrok.io/admin/register-face
   ```

## 📸 Dicas para Melhor Captura

1. **Iluminação:**
   - Use luz natural (de frente)
   - Evite contraluz
   - Iluminação uniforme no rosto

2. **Posicionamento:**
   - Rosto centralizado no círculo verde
   - Olhe diretamente para a câmera
   - Mantenha expressão neutra
   - Distância de ~50cm da câmera

3. **Ambiente:**
   - Fundo neutro (parede clara)
   - Sem óculos escuros
   - Cabelo não cobrindo o rosto

## 🔧 Passos no iPhone

1. Abra Safari (não Chrome!)
2. Acesse a URL do sistema
3. Vá para `/admin/register-face`
4. Digite o ID do aluno (ex: `ALU001`)
5. Clique em "📷 Iniciar Câmera"
6. Permita acesso à câmera
7. Posicione o rosto no círculo verde
8. Clique em "📸 Capturar e Cadastrar"
9. Copie o FaceID gerado
10. Cole no Supabase (campo `aws_face_id`)

## ✅ Teste do Kiosk

Depois de cadastrar a face:
```
http://SEU_IP:3000/kiosk
```

O sistema reconhecerá automaticamente!

## 🆘 Problemas Comuns

### "Erro ao indexar face"
- Melhore a iluminação
- Aproxime ou afaste o rosto
- Remova óculos/acessórios
- Tente em ambiente mais claro

### "Erro ao acessar câmera"
- Verifique permissões do Safari
- Use HTTPS (ngrok) se necessário
- Atualize iOS para versão mais recente

### "Face não reconhecida no kiosk"
- Verifique se o FaceID foi colado corretamente no Supabase
- Confirme que `is_active = true` na tabela students
- Tente recadastrar com melhor iluminação

## 📊 Verificar no Supabase

Após cadastro bem-sucedido:
1. Acesse Supabase Dashboard
2. Table Editor → students
3. Encontre o aluno pelo `student_id`
4. Cole o FaceID no campo `aws_face_id`
5. Salve (Ctrl+S)

Pronto! 🎉
