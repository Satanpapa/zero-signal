-- ZERO SIGNAL initial schema. Run once in Supabase SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  codename text not null,
  consented_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.archive_entries (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  classification text not null default 'RESTRICTED COPY',
  body text not null,
  is_published boolean not null default false,
  created_at timestamptz not null default now()
);

create or replace function public.is_archive_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.admin_users where user_id = auth.uid());
$$;

revoke all on function public.is_archive_admin() from public;
grant execute on function public.is_archive_admin() to authenticated;

create or replace function public.handle_new_archive_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, codename)
  values (
    new.id,
    coalesce(new.email, ''),
    coalesce(
      nullif(left(trim(new.raw_user_meta_data ->> 'codename'), 24), ''),
      split_part(coalesce(new.email, 'researcher'), '@', 1)
    )
  )
  on conflict (id) do update set email = excluded.email;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created_zero_signal on auth.users;
create trigger on_auth_user_created_zero_signal
  after insert on auth.users
  for each row execute procedure public.handle_new_archive_user();

alter table public.profiles enable row level security;
alter table public.admin_users enable row level security;
alter table public.archive_entries enable row level security;

drop policy if exists "profiles_select_self_or_admin" on public.profiles;
create policy "profiles_select_self_or_admin"
  on public.profiles for select to authenticated
  using (id = auth.uid() or public.is_archive_admin());

drop policy if exists "admins_select_membership" on public.admin_users;
create policy "admins_select_membership"
  on public.admin_users for select to authenticated
  using (user_id = auth.uid());

drop policy if exists "public_read_published_archive" on public.archive_entries;
create policy "public_read_published_archive"
  on public.archive_entries for select to anon
  using (is_published = true);

drop policy if exists "authenticated_read_published_or_admin" on public.archive_entries;
create policy "authenticated_read_published_or_admin"
  on public.archive_entries for select to authenticated
  using (is_published = true or public.is_archive_admin());

drop policy if exists "admins_insert_archive" on public.archive_entries;
create policy "admins_insert_archive"
  on public.archive_entries for insert to authenticated
  with check (public.is_archive_admin());

drop policy if exists "admins_update_archive" on public.archive_entries;
create policy "admins_update_archive"
  on public.archive_entries for update to authenticated
  using (public.is_archive_admin())
  with check (public.is_archive_admin());

drop policy if exists "admins_delete_archive" on public.archive_entries;
create policy "admins_delete_archive"
  on public.archive_entries for delete to authenticated
  using (public.is_archive_admin());

grant select on public.profiles to authenticated;
grant select on public.admin_users to authenticated;
grant select on public.archive_entries to anon, authenticated;
grant insert, update, delete on public.archive_entries to authenticated;

insert into public.archive_entries (slug, title, classification, body, is_published)
values
  ('first-pulse', 'Первый импульс', 'ОТКРЫТЫЙ ФРАГМЕНТ', 'В 03:17 приёмная станция зарегистрировала сигнал, которого не было ни в одном каталоге. Запись начинается с короткого импульса, затем следует пауза длительностью 73,4 секунды. Источник сигнала не установлен. На полях журнала обнаружена одна фраза: «Не отвечайте на первый вызов».', true),
  ('silence-protocol', 'Протокол тишины', 'РАССЕКРЕЧЕНО ЧАСТИЧНО', 'Оператор станции оставил заметку о повторяющемся шуме на пустой частоте. Шум повторяется с интервалом 11 часов. При попытке фильтрации в спектре проявляются три устойчивые полосы. В протоколе нет объяснения, почему последняя запись сделана почерком другого оператора.', true),
  ('zero-mark', 'Нулевая отметка', 'ФРАГМЕНТ ПОВРЕЖДЁН', 'На копии документа координаты заменены последовательностью символов. В доступной копии сохранилась только строка: 73.4 / ORPHEUS / 00:00. Остальные поля повреждены. Совпадение с частотой первого импульса пока считается случайным.', true)
on conflict (slug) do nothing;

-- After creating your account, add its UUID manually:
-- insert into public.admin_users (user_id) values ('YOUR_AUTH_USER_UUID');
-- Never expose a service-role/secret key in the browser.