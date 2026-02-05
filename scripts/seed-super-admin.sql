-- Run this in Supabase SQL Editor AFTER running schema.sql.
-- Creates first super_admin: username 'admin', password 'admin123'.
-- Uses bcrypt hash for 'admin123' (rounds=10). Generate your own with: node -e "const bcrypt=require('bcryptjs'); bcrypt.hash('admin123',10).then(h=>console.log(h))"

insert into public.users (id, username, password_hash, role, name)
values (
  gen_random_uuid(),
  'admin',
  '$2b$10$L3sWNdaOFH5neLA0cSyoTOFYMwWlBh6v.4PQeqcCra/UwIE73SzNi',
  'super_admin',
  'Super Admin'
)
on conflict (username) do update set password_hash = excluded.password_hash, role = excluded.role, name = excluded.name;

-- If the above hash doesn't work, generate one locally:
-- In project: node -e "require('bcryptjs').hash('admin123',10).then(h=>console.log(h))"
-- Then replace the password_hash value above and run again.
