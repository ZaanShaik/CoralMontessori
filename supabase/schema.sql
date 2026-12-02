-- Coral Montessori website database. Run this once in Supabase: SQL Editor > New query > paste > Run.

create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  quote text not null,
  name text not null,
  programme text default '',
  created_at timestamptz default now()
);

create table if not exists public.news (
  id uuid primary key default gen_random_uuid(),
  event_date date not null,
  type text not null,
  title text not null,
  body text default '',
  media jsonb default '[]'::jsonb,
  created_at timestamptz default now()
);

create table if not exists public.photos (
  id uuid primary key default gen_random_uuid(),
  url text not null,
  caption text default '',
  category text default 'campus',
  created_at timestamptz default now()
);

-- Visitors can read everything. Only a logged-in admin can change anything.
alter table public.testimonials enable row level security;
alter table public.news enable row level security;
alter table public.photos enable row level security;

drop policy if exists "public read testimonials" on public.testimonials;
drop policy if exists "admin write testimonials" on public.testimonials;
create policy "public read testimonials" on public.testimonials for select using (true);
create policy "admin write testimonials" on public.testimonials for all to authenticated using (true) with check (true);

drop policy if exists "public read news" on public.news;
drop policy if exists "admin write news" on public.news;
create policy "public read news" on public.news for select using (true);
create policy "admin write news" on public.news for all to authenticated using (true) with check (true);

drop policy if exists "public read photos" on public.photos;
drop policy if exists "admin write photos" on public.photos;
create policy "public read photos" on public.photos for select using (true);
create policy "admin write photos" on public.photos for all to authenticated using (true) with check (true);

-- File storage for photos and videos (bucket named "media", publicly viewable).
insert into storage.buckets (id, name, public) values ('media', 'media', true)
on conflict (id) do nothing;

drop policy if exists "public read media files" on storage.objects;
drop policy if exists "admin upload media files" on storage.objects;
drop policy if exists "admin update media files" on storage.objects;
drop policy if exists "admin delete media files" on storage.objects;
create policy "public read media files" on storage.objects for select using (bucket_id = 'media');
create policy "admin upload media files" on storage.objects for insert to authenticated with check (bucket_id = 'media');
create policy "admin update media files" on storage.objects for update to authenticated using (bucket_id = 'media');
create policy "admin delete media files" on storage.objects for delete to authenticated using (bucket_id = 'media');
