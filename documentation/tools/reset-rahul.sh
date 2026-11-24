q(){ "/c/Program Files/PostgreSQL/18/bin/psql.exe" -h 127.0.0.1 -U postgres -d workos_docs_demo -Atc "$1"; }
q "delete from work_sessions where attendance_id in (select id from attendance where attendance_date='2026-11-19' and employee_id=(select id from employees where employee_code='DEMO103'))" 2>&1 | head -2
q "delete from breaks where attendance_id in (select id from attendance where attendance_date='2026-11-19' and employee_id=(select id from employees where employee_code='DEMO103'))" 2>&1 | head -2
q "delete from attendance where attendance_date='2026-11-19' and employee_id=(select id from employees where employee_code='DEMO103')" 2>&1 | head -2
