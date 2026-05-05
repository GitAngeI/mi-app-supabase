import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://wuqkeooqxkmeagmasbbf.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Ind1cWtlb29xeGttZWFnbWFzYmJmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc5MzM3MTMsImV4cCI6MjA5MzUwOTcxM30.ysGawBfriLTZCBSFoBaKBt-Wfd0kTfTWXmDtrj8NHJI'
const supabase = createClient(supabaseUrl, supabaseKey)

async function obtenerEstudiantes() {
  const { data, error } = await supabase
    .from('Estudiantes')
    .select('*')

  if (error) {
    console.log('Error:', error)
  } else {
    console.log('Datos:', data)
  }
}

obtenerEstudiantes()