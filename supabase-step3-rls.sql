-- Parte 3: Configurar Row Level Security (RLS)
-- Execute esta parte DEPOIS da Parte 2

-- Habilitar Row Level Security
ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE access_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Remover policies antigas
DROP POLICY IF EXISTS "Allow public to read active students" ON students;
DROP POLICY IF EXISTS "Allow service role full access to students" ON students;
DROP POLICY IF EXISTS "Allow admins to manage students" ON students;

-- Policies para students (acesso publico para o kiosk funcionar)
CREATE POLICY "Allow public to read active students"
  ON students FOR SELECT
  USING (is_active = true);

CREATE POLICY "Allow service role full access to students"
  ON students FOR ALL
  USING (true)
  WITH CHECK (true);

-- Policies para admins (quando autenticados)
CREATE POLICY "Allow admins to manage students"
  ON students FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role IN ('admin', 'staff')
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role IN ('admin', 'staff')
    )
  );

-- Remover policies antigas de access_logs
DROP POLICY IF EXISTS "Allow public to read access logs" ON access_logs;
DROP POLICY IF EXISTS "Allow service role to insert access logs" ON access_logs;
DROP POLICY IF EXISTS "Allow admins to manage access logs" ON access_logs;

-- Policies para access_logs (permitir que o sistema insira logs)
CREATE POLICY "Allow public to read access logs"
  ON access_logs FOR SELECT
  USING (true);

CREATE POLICY "Allow service role to insert access logs"
  ON access_logs FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Allow admins to manage access logs"
  ON access_logs FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role IN ('admin', 'staff')
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role IN ('admin', 'staff')
    )
  );

-- Remover policies antigas de profiles
DROP POLICY IF EXISTS "Allow users to read own profile" ON profiles;
DROP POLICY IF EXISTS "Allow admins to read all profiles" ON profiles;

-- Policies para profiles
CREATE POLICY "Allow users to read own profile"
  ON profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Allow admins to read all profiles"
  ON profiles FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  );
