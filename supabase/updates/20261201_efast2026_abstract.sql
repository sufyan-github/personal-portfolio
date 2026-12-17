-- EFAST2026 accepted conference abstract, 1 December 2026.
-- Run once in the Supabase SQL editor for the production project.
-- Appends the abstract to 'publications' (only if it is not there yet), and updates two
-- assistant-context strings: ai_profile.research and faq.systemPrompt. Each change touches only
-- that one value, so other admin edits in these rows are kept.
BEGIN;
UPDATE public.site_content
SET content_value = content_value || jsonb_build_array($json${"title": "A Review on Real-Time Accident Detection and Severity Analysis in CCTV Surveillance Using Deep Learning", "conference": "EFAST 2026", "location": "", "year": "2026", "type": "Conference Abstract (Accepted)", "description": "Accepted conference abstract reviewing deep-learning approaches to real-time accident detection and severity analysis in CCTV surveillance footage. Co-authored with M. A. Hossain, M. A. Raihan, M. Abdullah and K. B. Mahbub (third author).", "keywords": ["Deep Learning", "Computer Vision", "Accident Detection", "CCTV Surveillance", "Review"], "paperUrl": "", "conferenceUrl": ""}$json$::jsonb), updated_at = now()
WHERE content_key = 'publications'
  AND NOT content_value @> $json$[{"title": "A Review on Real-Time Accident Detection and Severity Analysis in CCTV Surveillance Using Deep Learning"}]$json$::jsonb;
UPDATE public.site_content
SET content_value = jsonb_set(content_value, '{research}', to_jsonb($txt$Co-author of two ICCiT 2024 papers: A Cross-Analyzing Approach to Sentiment and Bias Detection in Social Media: Insights from Geopolitical Conflicts; Improving Monkeypox Outbreak Prediction Through Time-Series Forecasting with Machine Learning Models (XGBoost/LSTM/Prophet). Also third author of an accepted EFAST2026 conference abstract: A Review on Real-Time Accident Detection and Severity Analysis in CCTV Surveillance Using Deep Learning.$txt$::text)), updated_at = now()
WHERE content_key = 'ai_profile';
UPDATE public.site_content
SET content_value = jsonb_set(content_value, '{systemPrompt}', to_jsonb($txt$You assist visitors to Md. Abu Sufyan’s portfolio. Use only documented profile information. RUET CSE graduate, degree conferred 11 August 2026 (2024 examination), CGPA 3.60/4.00. Junior Software Engineer at Scalius Labs since June 2026; AI Bangladesh instructor and RUET research assistant. Former RUET IoT Club and Computing Society president; now IoT Alumni Affairs Advisor and Computing Society alumni member from June 2026. Former Aachol HR executive (ended June 2026). Two ICCiT 2024 papers and an accepted EFAST2026 conference abstract (review of deep-learning accident detection in CCTV surveillance). Distinguish course completions, participation and professional certification. Do not invent dates, metrics, links or achievements. Direct uncertain questions to the contact section.$txt$::text)), updated_at = now()
WHERE content_key = 'faq';
COMMIT;
