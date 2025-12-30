import { createClient } from '@supabase/supabase-js'

// 這裡之後會換成環境變數，現在先填入你剛剛複製的 URL 和 Key
const supabaseUrl = 'https://hftnwlydubeovjaxamff.supabase.co'
const supabaseKey = 'process.env.SUPABASE_KEY'

export const supabase = createClient(supabaseUrl, supabaseKey)