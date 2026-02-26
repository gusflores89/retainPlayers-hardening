import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://jhnxvvpbkteviytgvcgp.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Impobnh2dnBia3Rldml5dGd2Y2dwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzA3NjY4NTUsImV4cCI6MjA4NjM0Mjg1NX0.LfYrjUu45nx1DxFufyDE9X9TYzhmIUY5QigGAT0UOWw'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)