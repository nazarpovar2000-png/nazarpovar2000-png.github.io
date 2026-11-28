// Estimator by Nezer: Supabase connection (public anon key only, never the service key).
// Publishable key: safe to be public; RLS only allows inserting new requests.
window.ESTIMATOR_CONFIG = {
  supabaseUrl: 'https://eplytnsinuslkyjcvlcf.supabase.co',
  anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVwbHl0bnNpbnVzbGt5amN2bGNmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU4OTIzNzIsImV4cCI6MjExMTQ2ODM3Mn0.Eq9JOpUtbDObc4SpvXqSDW5YcLbQYnoTcdbhk5mr2XE',
  bucket: 'estimator-uploads',
};
