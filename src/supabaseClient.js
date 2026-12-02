import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://tjynrhycthirnckfxezf.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_01v4b6NunRwS82wI3NTIvQ_C0RZ76Bp';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
