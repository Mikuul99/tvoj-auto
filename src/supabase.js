import { createClient } from '@supabase/supabase-js'

// Replace with your actual keys from Supabase
const supabaseUrl = 'https://gudtoqztzcstooruqcfc.supabase.co'
const supabaseAnonKey =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imd1ZHRvcXp0emNzdG9vcnVxY2ZjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTkzODIzNjcsImV4cCI6MjA3NDk1ODM2N30.0WE7TB_JgG5VqECV-l-vJjq7LOON7hLAXXgaDYqzLk0'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
