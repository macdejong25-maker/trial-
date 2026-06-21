# BatchBoss Supabase Schema

This document summarizes the Supabase database migrations for BatchBoss.

## Migration order

1. `20260621082000_enable_extensions_and_types.sql`
   - Enables `pgcrypto`, `citext`, and `postgis`.
   - Defines application enums for roles, statuses, subscriptions, disputes, and audit actions.
2. `20260621082100_create_core_schema.sql`
   - Creates the commercial SaaS data model.
   - Uses organizations as the tenant boundary.
   - Adds marketplace, dispatch, billing, notification, dispute, webhook, and audit tables.
3. `20260621082200_create_functions_triggers_indexes.sql`
   - Adds helper functions for tenant access checks.
   - Adds PostGIS location triggers.
   - Adds `updated_at` triggers.
   - Adds dashboard, matching, billing, and dispatch indexes.
4. `20260621082300_enable_rls_policies.sql`
   - Enables Row Level Security on every application table.
   - Adds role-aware and organization-aware policies.
   - Grants authenticated table access constrained by RLS.

## Tenant model

BatchBoss uses `organizations` as the main tenant boundary.

```txt
auth.users.id -> profiles.id
profiles.id -> organization_members.profile_id
organization_members.organization_id -> organizations.id
```

A user may belong to multiple organizations, but one membership may be marked as the default. Organization owners and admins can manage organization membership, invitations, billing visibility, supplier assets, and dispatch access.

## Core marketplace relationships

```txt
organizations(contractor) -> pour_requests
pour_requests -> matches
organizations(supplier) -> matches
organizations(supplier) -> trucks
organizations(supplier) -> supplier_availability
pour_requests -> quotes
quotes -> bookings
bookings -> deliveries
bookings -> disputes
profiles/organizations -> notifications
organizations -> subscriptions -> invoices
```

## Matching foundations

The schema stores geospatial points using PostGIS `geography(Point, 4326)` columns:

- `organizations.location`
- `supplier_service_areas.center_location`
- `trucks.current_location`
- `pour_requests.job_site_location`

Latitude and longitude columns remain available for forms and API payloads. Triggers keep the geography columns synchronized.

The `find_supplier_candidates(pour_request_id)` helper returns verified suppliers inside service radius with matching open availability windows. Application code can use this as the base candidate query, score the results, and write ranked rows into `matches`.

## RLS assumptions

- Supabase Auth is the source of identity.
- App users access data with the `authenticated` role.
- Server-only API routes, Stripe webhooks, scheduled matching, and admin maintenance jobs should use the Supabase service role.
- RLS is enabled on every application table.
- Platform admins are determined by either:
  - `profiles.role = 'admin'`, or
  - membership in an admin organization as `owner` or `admin`.

## Billing assumptions

Stripe remains the source of truth for subscriptions and invoices. BatchBoss stores local mirrors in:

- `subscriptions`
- `invoices`
- `stripe_webhook_events`

Billing records are visible only to platform admins or organization members with `owner`, `admin`, or `billing` membership roles.

## Important implementation notes

- Client-side Supabase access is safe for reads and simple writes because RLS is enforced.
- Sensitive lifecycle transitions such as accepting quotes, creating bookings, processing Stripe webhooks, resolving disputes, and generating matches should be performed through server routes with explicit validation.
- The schema is ready for MVP features and can expand into Stripe Connect, GPS tracking, route optimization, and advanced matching without replacing the core data model.
