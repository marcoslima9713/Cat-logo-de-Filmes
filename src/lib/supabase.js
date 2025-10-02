import { createClient } from '@supabase/supabase-js'

// 🔧 CONFIGURAÇÃO DO PROJETO CATÁLOGO DE FILMES
// ID do projeto: uftaxpicbvvovekgtkhy
// 
// ⚠️ IMPORTANTE: Substitua as credenciais abaixo pelas reais do seu projeto
// Acesse: https://app.supabase.io/ → Projeto uftaxpicbvvovekgtkhy → Settings → API

const supabaseUrl = 'https://uftaxpicbvvovekgtkhy.supabase.co'
// 🔑 SUBSTITUA pela chave anônima real do seu projeto
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVmdGF4cGljYnZ2b3Zla2d0a2h5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTkzNjA3MjUsImV4cCI6MjA3NDkzNjcyNX0.ioLheo6OKJPi4I7rrXZBPbXVyWGPz-NSGmGz7ekZr9s'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// 📝 Para obter as credenciais:
// 1. Acesse https://app.supabase.io/
// 2. Selecione o projeto uftaxpicbvvovekgtkhy
// 3. Vá em Settings → API
// 4. Copie a "anon public key" e substitua acima
