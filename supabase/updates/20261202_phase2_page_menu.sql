-- Phase 2: the menu links to pages instead of one-page sections. 2 December 2026.
-- Run once in the Supabase SQL editor, or let the site fall back: the menu code shows the page
-- menu by default while this row still holds only the old "#section" links.
BEGIN;
UPDATE public.site_content SET content_value = $json${"siteTitle":"Abu Sufyan","cvUrl":"/assets/cv/Abu_Sufyan_CV.pdf","cvFileName":"Abu_Sufyan_CV.pdf","enableActiveHighlight":true,"items":[{"name":"Home","href":"/"},{"name":"Research","href":"/research"},{"name":"Projects","href":"/projects"},{"name":"CV","href":"/cv"},{"name":"Activities","href":"/activities"},{"name":"Contact","href":"/#contact"}]}$json$::jsonb, updated_at = now() WHERE content_key = 'navigation';
COMMIT;
