import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://qbqggbholeeduvqdftrb.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFicWdnYmhvbGVlZHV2cWRmdHJiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQyMTQwMjMsImV4cCI6MjA3OTc5MDAyM30.O7C9UqzLQ2c34y5rXwrAu9wVx4ppm6YgAC_ZIblo4mw';

export const supabase = createClient(supabaseUrl, supabaseKey);