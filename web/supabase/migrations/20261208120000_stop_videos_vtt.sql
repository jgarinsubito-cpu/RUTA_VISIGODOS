-- Subtitles (WebVTT) for the videos of stops. The importer's --subir-medios uploads them to
-- stop-videos next to each MP4 and its JPG cover (/media/video/ in src/lib/media-store.ts), and the
-- player reads them from the store's domain (<video crossOrigin="anonymous">). Apply after
-- 20261202120000_stop_videos.sql.
update storage.buckets
  set allowed_mime_types = array['video/mp4', 'image/jpeg', 'text/vtt']
  where id = 'stop-videos';
