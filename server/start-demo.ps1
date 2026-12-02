# Runs the API against the LOCAL demo database (bigwigs_demo) instead of the remote one in .env.
# Environment variables set here win over .env, so the remote Supabase database is never touched.
# Mail and Supabase file storage are switched off so the demo cannot send real e-mail or upload files.
#
#   cd server
#   ./start-demo.ps1
$env:DATABASE_URL = 'postgresql://postgres@127.0.0.1:5432/bigwigs_demo'
$env:DIRECT_URL = 'postgresql://postgres@127.0.0.1:5432/bigwigs_demo'
$env:SMTP_HOST = ''
$env:RESEND_API_KEY = ''
$env:MAIL_REDIRECT_TO = ''
$env:SUPABASE_URL = ''
$env:SUPABASE_SERVICE_ROLE_KEY = ''
Write-Host "API will use: $env:DATABASE_URL"
npm run start:dev
