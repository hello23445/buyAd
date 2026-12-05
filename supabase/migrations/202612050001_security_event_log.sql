-- Minimal security telemetry. Events are pseudonymous by Telegram ID and expire after 30 days.
create table if not exists public.security_event_log (
  id uuid primary key default gen_random_uuid(),
  telegram_id text not null,
  event_type text not null check (event_type in (
    'screen_transition','menu_open','modal_open','pointer_activity',
    'ui_activity_burst','devtools_shortcut','ad_created','ad_updated',
    'crystal_balance_jump','server_rejection'
  )),
  event_count integer not null default 1 check (event_count between 1 and 10000),
  event_data jsonb not null default '{}'::jsonb,
  occurred_at timestamptz not null default now(),
  expires_at timestamptz not null default now() + interval '30 days',
  consent_version text not null
);
create index if not exists security_event_log_user_time_idx
  on public.security_event_log (telegram_id, occurred_at desc);
create index if not exists security_event_log_expiry_idx
  on public.security_event_log (expires_at);
alter table public.security_event_log enable row level security;
revoke all on public.security_event_log from anon, authenticated;
-- Only Edge Functions using the service-role key may read or write this table.
