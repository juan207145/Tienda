import { createClient } from '@supabase/supabase-js';

// Tus claves (las que enviaste)
const supabaseUrl = 'https://itufzlvoeuxuvtuepukj.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Iml0dWZ6bHZvZXV4dXZ0dWVwdWtqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM5MTMyMzQsImV4cCI6MjA3OTQ4OTIzNH0.i1xptYBKTbe0pDycxTM1s8AK1jd_69H0mj9jVI09Om0';

export const supabase = createClient(supabaseUrl, supabaseKey);

