-- 360° videos of stops (prepared with scripts/preparar-360.ts: two MP4 versions and a JPG cover).
-- Apply after 20261105130000_stop_models.sql. Public bucket: videos are shown to every visitor;
-- only staff upload. No size limit of its own: the project's upload limit applies (50 MB per file
-- on Supabase's free plan, so real 360° videos need a paid plan or another host: docs/VIDEO360.md).
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('stop-videos', 'stop-videos', true, null, array['video/mp4', 'image/jpeg'])
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "stop_videos_select_staff" on storage.objects;
create policy "stop_videos_select_staff" on storage.objects
  for select to authenticated
  using (bucket_id = 'stop-videos' and (select public.is_staff()));

drop policy if exists "stop_videos_insert_staff" on storage.objects;
create policy "stop_videos_insert_staff" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'stop-videos' and (select public.is_staff()));

drop policy if exists "stop_videos_delete_staff" on storage.objects;
create policy "stop_videos_delete_staff" on storage.objects
  for delete to authenticated
  using (bucket_id = 'stop-videos' and (select public.is_staff()));
