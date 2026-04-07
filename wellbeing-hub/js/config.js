/* ============================================================
   SUPABASE CONFIGURATION
   ============================================================
   1. Go to: https://supabase.com/dashboard
   2. Open your project → Project Settings → API
   3. Copy the "anon / public" key and paste it below
   ============================================================ */

const SUPABASE_URL = 'https://jcdkfhnbedymfbdntuiy.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpjZGtmaG5iZWR5bWZiZG50dWl5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzU1NDg1MjUsImV4cCI6MjA5MTEyNDUyNX0.YkfHMW46PfVdUPcLvSX6FFoFAFshrTS3uhIHXTlaRWw'; // ← Replace with your actual anon key

// Initialize the Supabase client (exposed globally for app.js)
const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);