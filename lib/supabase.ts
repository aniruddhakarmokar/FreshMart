
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://yxatbmisxcghfdqhymoi.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inl4YXRibWlzeGNnaGZkcWh5bW9pIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njk3Mzk1MDEsImV4cCI6MjA4NTMxNTUwMX0.0-dtiyrRviOdsnKo5y8Ojgsa3wjaW7Dzkw28T_7t21w';

export const supabase = createClient(supabaseUrl, supabaseKey);
