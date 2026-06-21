-- BatchBoss core relational schema.
-- This migration intentionally models organizations as the tenant boundary.

create table public.organizations (
  id uuid primary key default extensions.gen_random_uuid(),
  name text not null,
  type public.organization_type not null,
  billing_email extensions.citext,
  phone text,
  website text,
  address_line_1 text,
  address_line_2 text,
  city text,
  state text,
  postal_code text,
  country text not null default 'US',
  latitude numeric(9, 6),
  longitude numeric(9, 6),
  location extensions.geography(Point, 4326),
  service_radius_miles numeric(8, 2),
  verification_status public.verification_status not null default 'pending',
  stripe_customer_id text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint organizations_name_not_blank check (length(btrim(name)) > 0),
  constraint organizations_latitude_range check (latitude is null or latitude between -90 and 90),
  constraint organizations_longitude_range check (longitude is null or longitude between -180 and 180),
  constraint organizations_service_radius_positive check (service_radius_miles is null or service_radius_miles > 0)
);

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  primary_organization_id uuid references public.organizations(id) on delete set null,
  full_name text,
  email extensions.citext not null,
  phone text,
  role public.app_role not null default 'contractor',
  avatar_url text,
  onboarding_completed boolean not null default false,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint profiles_email_not_blank check (length(btrim(email::text)) > 0)
);

create table public.organization_members (
  id uuid primary key default extensions.gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  profile_id uuid not null references public.profiles(id) on delete cascade,
  role public.organization_member_role not null default 'member',
  is_default boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (organization_id, profile_id)
);

create table public.organization_invitations (
  id uuid primary key default extensions.gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  invited_email extensions.citext not null,
  invited_role public.organization_member_role not null default 'member',
  invited_by_profile_id uuid references public.profiles(id) on delete set null,
  status public.invitation_status not null default 'pending',
  token_hash text not null,
  expires_at timestamptz not null,
  accepted_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (organization_id, invited_email, status),
  constraint organization_invitations_email_not_blank check (length(btrim(invited_email::text)) > 0)
);

create table public.supplier_service_areas (
  id uuid primary key default extensions.gen_random_uuid(),
  supplier_org_id uuid not null references public.organizations(id) on delete cascade,
  name text not null,
  center_latitude numeric(9, 6),
  center_longitude numeric(9, 6),
  center_location extensions.geography(Point, 4326),
  radius_miles numeric(8, 2) not null,
  status public.service_area_status not null default 'active',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint supplier_service_areas_radius_positive check (radius_miles > 0),
  constraint supplier_service_areas_latitude_range check (center_latitude is null or center_latitude between -90 and 90),
  constraint supplier_service_areas_longitude_range check (center_longitude is null or center_longitude between -180 and 180)
);

create table public.trucks (
  id uuid primary key default extensions.gen_random_uuid(),
  supplier_org_id uuid not null references public.organizations(id) on delete cascade,
  truck_number text not null,
  capacity_yards numeric(8, 2) not null,
  status public.truck_status not null default 'available',
  license_plate text,
  current_latitude numeric(9, 6),
  current_longitude numeric(9, 6),
  current_location extensions.geography(Point, 4326),
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (supplier_org_id, truck_number),
  constraint trucks_capacity_positive check (capacity_yards > 0),
  constraint trucks_current_latitude_range check (current_latitude is null or current_latitude between -90 and 90),
  constraint trucks_current_longitude_range check (current_longitude is null or current_longitude between -180 and 180)
);

create table public.supplier_availability (
  id uuid primary key default extensions.gen_random_uuid(),
  supplier_org_id uuid not null references public.organizations(id) on delete cascade,
  truck_id uuid references public.trucks(id) on delete cascade,
  available_date date not null,
  start_time time not null,
  end_time time not null,
  capacity_yards numeric(8, 2) not null,
  status public.availability_status not null default 'open',
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint supplier_availability_capacity_positive check (capacity_yards > 0),
  constraint supplier_availability_time_window check (end_time > start_time)
);

create table public.pour_requests (
  id uuid primary key default extensions.gen_random_uuid(),
  contractor_org_id uuid not null references public.organizations(id) on delete cascade,
  created_by_profile_id uuid references public.profiles(id) on delete set null,
  project_name text not null,
  job_site_address text not null,
  job_site_address_line_2 text,
  city text not null,
  state text not null,
  postal_code text not null,
  country text not null default 'US',
  latitude numeric(9, 6) not null,
  longitude numeric(9, 6) not null,
  job_site_location extensions.geography(Point, 4326),
  requested_date date not null,
  requested_start_time time not null,
  requested_end_time time,
  volume_yards numeric(10, 2) not null,
  mix_type text not null,
  slump text,
  placement_method text,
  site_contact_name text,
  site_contact_phone text,
  notes text,
  status public.pour_request_status not null default 'draft',
  expires_at timestamptz,
  submitted_at timestamptz,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint pour_requests_project_name_not_blank check (length(btrim(project_name)) > 0),
  constraint pour_requests_job_site_address_not_blank check (length(btrim(job_site_address)) > 0),
  constraint pour_requests_latitude_range check (latitude between -90 and 90),
  constraint pour_requests_longitude_range check (longitude between -180 and 180),
  constraint pour_requests_volume_positive check (volume_yards > 0),
  constraint pour_requests_time_window check (requested_end_time is null or requested_end_time > requested_start_time)
);

create table public.matches (
  id uuid primary key default extensions.gen_random_uuid(),
  pour_request_id uuid not null references public.pour_requests(id) on delete cascade,
  supplier_org_id uuid not null references public.organizations(id) on delete cascade,
  score numeric(7, 4) not null default 0,
  distance_miles numeric(10, 2),
  capacity_score numeric(7, 4) not null default 0,
  availability_score numeric(7, 4) not null default 0,
  time_score numeric(7, 4) not null default 0,
  price_score numeric(7, 4) not null default 0,
  reliability_score numeric(7, 4) not null default 0,
  status public.match_status not null default 'generated',
  scoring_details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (pour_request_id, supplier_org_id),
  constraint matches_score_range check (score between 0 and 1),
  constraint matches_capacity_score_range check (capacity_score between 0 and 1),
  constraint matches_availability_score_range check (availability_score between 0 and 1),
  constraint matches_time_score_range check (time_score between 0 and 1),
  constraint matches_price_score_range check (price_score between 0 and 1),
  constraint matches_reliability_score_range check (reliability_score between 0 and 1),
  constraint matches_distance_non_negative check (distance_miles is null or distance_miles >= 0)
);

create table public.quotes (
  id uuid primary key default extensions.gen_random_uuid(),
  pour_request_id uuid not null references public.pour_requests(id) on delete cascade,
  supplier_org_id uuid not null references public.organizations(id) on delete cascade,
  submitted_by_profile_id uuid references public.profiles(id) on delete set null,
  price_total numeric(12, 2) not null,
  price_per_yard numeric(12, 2),
  delivery_fee numeric(12, 2),
  estimated_delivery_at timestamptz not null,
  valid_until timestamptz not null,
  terms text,
  notes text,
  status public.quote_status not null default 'submitted',
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint quotes_price_total_non_negative check (price_total >= 0),
  constraint quotes_price_per_yard_non_negative check (price_per_yard is null or price_per_yard >= 0),
  constraint quotes_delivery_fee_non_negative check (delivery_fee is null or delivery_fee >= 0),
  constraint quotes_valid_until_after_created check (valid_until > created_at)
);

create table public.bookings (
  id uuid primary key default extensions.gen_random_uuid(),
  pour_request_id uuid not null references public.pour_requests(id) on delete restrict,
  quote_id uuid not null references public.quotes(id) on delete restrict,
  contractor_org_id uuid not null references public.organizations(id) on delete restrict,
  supplier_org_id uuid not null references public.organizations(id) on delete restrict,
  status public.booking_status not null default 'pending_dispatch',
  scheduled_at timestamptz not null,
  accepted_at timestamptz not null default now(),
  completed_at timestamptz,
  cancelled_at timestamptz,
  cancellation_reason text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (quote_id),
  constraint bookings_distinct_parties check (contractor_org_id <> supplier_org_id)
);

create table public.deliveries (
  id uuid primary key default extensions.gen_random_uuid(),
  booking_id uuid not null references public.bookings(id) on delete cascade,
  truck_id uuid references public.trucks(id) on delete set null,
  dispatcher_profile_id uuid references public.profiles(id) on delete set null,
  driver_name text,
  load_sequence integer not null default 1,
  scheduled_departure_at timestamptz,
  scheduled_arrival_at timestamptz not null,
  actual_departure_at timestamptz,
  actual_arrival_at timestamptz,
  status public.delivery_status not null default 'scheduled',
  notes text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (booking_id, load_sequence),
  constraint deliveries_load_sequence_positive check (load_sequence > 0),
  constraint deliveries_scheduled_window check (
    scheduled_departure_at is null or scheduled_arrival_at >= scheduled_departure_at
  )
);

create table public.notifications (
  id uuid primary key default extensions.gen_random_uuid(),
  profile_id uuid references public.profiles(id) on delete cascade,
  organization_id uuid references public.organizations(id) on delete cascade,
  type public.notification_type not null,
  title text not null,
  message text not null,
  action_url text,
  read_at timestamptz,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  constraint notifications_recipient_required check (profile_id is not null or organization_id is not null),
  constraint notifications_title_not_blank check (length(btrim(title)) > 0),
  constraint notifications_message_not_blank check (length(btrim(message)) > 0)
);

create table public.subscriptions (
  id uuid primary key default extensions.gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  stripe_customer_id text not null,
  stripe_subscription_id text unique,
  plan public.subscription_plan not null default 'trial',
  status public.subscription_status not null default 'trialing',
  trial_ends_at timestamptz,
  current_period_start timestamptz,
  current_period_end timestamptz,
  cancel_at_period_end boolean not null default false,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.invoices (
  id uuid primary key default extensions.gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  subscription_id uuid references public.subscriptions(id) on delete set null,
  stripe_invoice_id text not null unique,
  amount_due_cents integer not null,
  amount_paid_cents integer not null default 0,
  currency text not null default 'usd',
  status text not null,
  hosted_invoice_url text,
  invoice_pdf text,
  issued_at timestamptz,
  paid_at timestamptz,
  created_at timestamptz not null default now(),
  constraint invoices_amount_due_non_negative check (amount_due_cents >= 0),
  constraint invoices_amount_paid_non_negative check (amount_paid_cents >= 0)
);

create table public.disputes (
  id uuid primary key default extensions.gen_random_uuid(),
  booking_id uuid not null references public.bookings(id) on delete cascade,
  opened_by_profile_id uuid references public.profiles(id) on delete set null,
  reason text not null,
  description text not null,
  status public.dispute_status not null default 'open',
  resolution_notes text,
  resolved_by_profile_id uuid references public.profiles(id) on delete set null,
  resolved_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint disputes_reason_not_blank check (length(btrim(reason)) > 0),
  constraint disputes_description_not_blank check (length(btrim(description)) > 0)
);

create table public.stripe_webhook_events (
  id uuid primary key default extensions.gen_random_uuid(),
  stripe_event_id text not null unique,
  event_type text not null,
  payload jsonb not null,
  processed_at timestamptz,
  processing_error text,
  created_at timestamptz not null default now()
);

create table public.audit_logs (
  id uuid primary key default extensions.gen_random_uuid(),
  organization_id uuid references public.organizations(id) on delete set null,
  actor_profile_id uuid references public.profiles(id) on delete set null,
  action public.audit_action not null,
  entity_table text not null,
  entity_id uuid,
  old_values jsonb,
  new_values jsonb,
  created_at timestamptz not null default now()
);
