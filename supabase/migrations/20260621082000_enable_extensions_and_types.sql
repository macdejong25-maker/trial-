-- BatchBoss foundational PostgreSQL extensions and domain types.
-- Supabase runs migrations with elevated privileges, so extensions are installed
-- in the `extensions` schema where Supabase expects them.

create schema if not exists extensions;

create extension if not exists pgcrypto with schema extensions;
create extension if not exists citext with schema extensions;
create extension if not exists postgis with schema extensions;

grant usage on schema extensions to anon, authenticated, service_role;

create type public.app_role as enum (
  'contractor',
  'supplier',
  'dispatcher',
  'admin'
);

create type public.organization_type as enum (
  'contractor',
  'supplier',
  'dispatcher',
  'admin',
  'hybrid'
);

create type public.organization_member_role as enum (
  'owner',
  'admin',
  'dispatcher',
  'billing',
  'member',
  'read_only'
);

create type public.verification_status as enum (
  'pending',
  'verified',
  'rejected',
  'suspended'
);

create type public.service_area_status as enum (
  'active',
  'inactive'
);

create type public.pour_request_status as enum (
  'draft',
  'submitted',
  'matching',
  'offers_received',
  'booked',
  'in_progress',
  'completed',
  'cancelled',
  'expired'
);

create type public.truck_status as enum (
  'available',
  'maintenance',
  'inactive'
);

create type public.availability_status as enum (
  'open',
  'reserved',
  'booked',
  'blocked'
);

create type public.match_status as enum (
  'generated',
  'viewed',
  'quoted',
  'dismissed',
  'expired'
);

create type public.quote_status as enum (
  'submitted',
  'accepted',
  'rejected',
  'expired',
  'withdrawn'
);

create type public.booking_status as enum (
  'pending_dispatch',
  'truck_assigned',
  'confirmed',
  'en_route',
  'delivered',
  'completed',
  'cancelled',
  'disputed'
);

create type public.delivery_status as enum (
  'scheduled',
  'assigned',
  'loading',
  'en_route',
  'on_site',
  'pouring',
  'completed',
  'delayed',
  'cancelled'
);

create type public.notification_type as enum (
  'match',
  'quote',
  'booking',
  'delivery',
  'billing',
  'dispute',
  'system'
);

create type public.subscription_plan as enum (
  'trial',
  'contractor_starter',
  'supplier_growth',
  'pro',
  'enterprise'
);

create type public.subscription_status as enum (
  'incomplete',
  'incomplete_expired',
  'trialing',
  'active',
  'past_due',
  'canceled',
  'unpaid',
  'paused'
);

create type public.dispute_status as enum (
  'open',
  'under_review',
  'resolved',
  'dismissed'
);

create type public.invitation_status as enum (
  'pending',
  'accepted',
  'revoked',
  'expired'
);

create type public.audit_action as enum (
  'created',
  'updated',
  'deleted',
  'status_changed',
  'billing_event',
  'webhook_received'
);
