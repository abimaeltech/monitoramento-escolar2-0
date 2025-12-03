-- Script para adicionar coluna aws_face_id na tabela students
-- Execute este SQL no SQL Editor do Supabase

-- Adicionar coluna aws_face_id se não existir
ALTER TABLE students 
ADD COLUMN IF NOT EXISTS aws_face_id TEXT;

-- Criar índice para busca rápida
CREATE INDEX IF NOT EXISTS idx_students_aws_face_id 
ON students(aws_face_id);

-- Verificar a estrutura da tabela
SELECT column_name, data_type, is_nullable
FROM information_schema.columns
WHERE table_name = 'students'
ORDER BY ordinal_position;
