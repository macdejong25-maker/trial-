-- BatchBoss database helpers, triggers, and indexes.

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create or replace function public.set_organization_location()
returns trigger
language plpgsql
as $$
begin
  if new.latitude is not null and new.longitude is not null then
    new.location = extensions.ST_SetSRID(
      extensions.ST_MakePoint(new.longitude::double precision, new.latitude::double precision),
      4326
    )::extensions.geography;
  else
    new.location = null;
  end if;

  return new;
end;
$$;

create or replace function public.set_supplier_service_area_location()
returns trigger
language plpgsql
as $$
begin
  if new.center_latitude is not null and new.center_longitude is not null then
    new.center_location = extensions.ST_SetSRID(
      extensions.ST_MakePoint(new.center_longitude::double precision, new.center_latitude::double precision),
      4326
    )::extensions.geography;
  else
    new.center_location = null;
  end if;

  return new;
end;
$$;

create or replace function public.set_truck_location()
returns trigger
language plpgsql
as $$
begin
  if new.current_latitude is not null and new.current_longitude is not null then
    new.current_location = extensions.ST_SetSRID(
      extensions.ST_MakePoint(new.current_longitude::double precision, new.current_latitude::double precision),
      4326
    )::extensions.geography;
  else
    new.current_location = null;
  end if;

  return new;
end;
$$;

create or replace function public.set_pour_request_location()
returns trigger
language plpgsql
as $$
begin
  new.job_site_location = extensions.ST_SetSRID(
    extensions.ST_MakePoint(new.longitude::double precision, new.latitude::double precision),
    4326
  )::extensions.geography;

  return new;
end;
$$;

create or replace function public.sync_default_organization_membership()
returns trigger
language plpgsql
as $$
begin
  if new.is_default then
    update public.organization_members
       set is_default = false,
           updated_at = now()
     where profile_id = new.profile_id
       and id <> new.id
       and is_default;

    update public.profiles
       set primary_organization_id = new.organization_id,
           updated_at = now()
     where id = new.profile_id;
  end if;

  return new;
end;
$$;

create or replace function public.current_profile_id()
returns uuid
language sql
stable
as $$
  select auth.uid();
$$;

create or replace function public.is_platform_admin()
returns boolean
language sql
stable
security definer
set search_path = public, auth, extensions
as $$
  select coalesce(
    exists (
      select 1
      from public.profiles p
      where p.id = auth.uid()
        and p.role = 'admin'
    )
    or exists (
      select 1
      from public.organization_members om
      join public.organizations o on o.id = om.organization_id
      where om.profile_id = auth.uid()
        and o.type = 'admin'
        and om.role in ('owner', 'admin')
    ),
    false
  );
$$;

create or replace function public.is_org_member(target_organization_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public, auth, extensions
as $$
  select coalesce(
    exists (
      select 1
      from public.organization_members om
      where om.organization_id = target_organization_id
        and om.profile_id = auth.uid()
    ),
    false
  );
$$;

create or replace function public.has_org_role(
  target_organization_id uuid,
  allowed_roles public.organization_member_role[]
)
returns boolean
language sql
stable
security definer
set search_path = public, auth, extensions
as $$
  select coalesce(
    exists (
      select 1
      from public.organization_members om
      where om.organization_id = target_organization_id
        and om.profile_id = auth.uid()
        and om.role = any(allowed_roles)
    ),
    false
  );
$$;

create or replace function public.can_manage_org(target_organization_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public, auth, extensions
as $$
  select public.is_platform_admin()
    or public.has_org_role(
      target_organization_id,
      array['owner'::public.organization_member_role, 'admin'::public.organization_member_role]
    );
$$;

create or replace function public.can_dispatch_for_org(target_organization_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public, auth, extensions
as $$
  select public.is_platform_admin()
    or public.has_org_role(
      target_organization_id,
      array[
        'owner'::public.organization_member_role,
        'admin'::public.organization_member_role,
        'dispatcher'::public.organization_member_role
      ]
    );
$$;

create or replace function public.can_view_billing(target_organization_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public, auth, extensions
as $$
  select public.is_platform_admin()
    or public.has_org_role(
      target_organization_id,
      array[
        'owner'::public.organization_member_role,
        'admin'::public.organization_member_role,
        'billing'::public.organization_member_role
      ]
    );
$$;

create or replace function public.shares_org_with_profile(target_profile_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public, auth, extensions
as $$
  select public.is_platform_admin()
    or target_profile_id = auth.uid()
    or exists (
      select 1
      from public.organization_members current_member
      join public.organization_members target_member
        on target_member.organization_id = current_member.organization_id
      where current_member.profile_id = auth.uid()
        and target_member.profile_id = target_profile_id
    );
$$;

create or replace function public.organization_has_members(target_organization_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public, auth, extensions
as $$
  select exists (
    select 1
    from public.organization_members om
    where om.organization_id = target_organization_id
  );
$$;

create or replace function public.can_view_pour_request(target_pour_request_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public, auth, extensions
as $$
  select public.is_platform_admin()
    or exists (
      select 1
      from public.pour_requests pr
      where pr.id = target_pour_request_id
        and public.is_org_member(pr.contractor_org_id)
    )
    or exists (
      select 1
      from public.matches m
      where m.pour_request_id = target_pour_request_id
        and public.is_org_member(m.supplier_org_id)
    )
    or exists (
      select 1
      from public.quotes q
      where q.pour_request_id = target_pour_request_id
        and public.is_org_member(q.supplier_org_id)
    )
    or exists (
      select 1
      from public.bookings b
      where b.pour_request_id = target_pour_request_id
        and (
          public.is_org_member(b.contractor_org_id)
          or public.is_org_member(b.supplier_org_id)
        )
    );
$$;

create or replace function public.can_view_booking(target_booking_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public, auth, extensions
as $$
  select public.is_platform_admin()
    or exists (
      select 1
      from public.bookings b
      where b.id = target_booking_id
        and (
          public.is_org_member(b.contractor_org_id)
          or public.is_org_member(b.supplier_org_id)
        )
    );
$$;

create or replace function public.distance_miles(
  point_a extensions.geography,
  point_b extensions.geography
)
returns numeric
language sql
immutable
strict
as $$
  select round((extensions.ST_Distance(point_a, point_b) / 1609.344)::numeric, 2);
$$;

create or replace function public.find_supplier_candidates(target_pour_request_id uuid)
returns table (
  supplier_org_id uuid,
  distance_miles numeric,
  available_capacity_yards numeric,
  availability_windows bigint
)
language sql
stable
security definer
set search_path = public, auth, extensions
as $$
  select
    o.id as supplier_org_id,
    public.distance_miles(pr.job_site_location, coalesce(sa.center_location, o.location)) as distance_miles,
    coalesce(sum(av.capacity_yards) filter (where av.status = 'open'), 0) as available_capacity_yards,
    count(av.id) filter (where av.status = 'open') as availability_windows
  from public.pour_requests pr
  join public.organizations o
    on o.type in ('supplier', 'hybrid')
   and o.verification_status = 'verified'
  left join public.supplier_service_areas sa
    on sa.supplier_org_id = o.id
   and sa.status = 'active'
  left join public.supplier_availability av
    on av.supplier_org_id = o.id
   and av.available_date = pr.requested_date
   and av.start_time <= pr.requested_start_time
   and (pr.requested_end_time is null or av.end_time >= pr.requested_end_time)
   and av.status = 'open'
  where pr.id = target_pour_request_id
    and pr.job_site_location is not null
    and coalesce(sa.center_location, o.location) is not null
    and public.distance_miles(pr.job_site_location, coalesce(sa.center_location, o.location))
      <= coalesce(sa.radius_miles, o.service_radius_miles)
  group by o.id, pr.job_site_location, coalesce(sa.center_location, o.location)
  order by distance_miles asc, available_capacity_yards desc;
$$;

grant execute on function public.current_profile_id() to authenticated, service_role;
grant execute on function public.is_platform_admin() to authenticated, service_role;
grant execute on function public.is_org_member(uuid) to authenticated, service_role;
grant execute on function public.has_org_role(uuid, public.organization_member_role[]) to authenticated, service_role;
grant execute on function public.can_manage_org(uuid) to authenticated, service_role;
grant execute on function public.can_dispatch_for_org(uuid) to authenticated, service_role;
grant execute on function public.can_view_billing(uuid) to authenticated, service_role;
grant execute on function public.shares_org_with_profile(uuid) to authenticated, service_role;
grant execute on function public.organization_has_members(uuid) to authenticated, service_role;
grant execute on function public.can_view_pour_request(uuid) to authenticated, service_role;
grant execute on function public.can_view_booking(uuid) to authenticated, service_role;
grant execute on function public.distance_miles(extensions.geography, extensions.geography) to authenticated, service_role;
grant execute on function public.find_supplier_candidates(uuid) to authenticated, service_role;

create trigger set_organizations_updated_at
before update on public.organizations
for each row execute function public.set_updated_at();

create trigger set_profiles_updated_at
before update on public.profiles
for each row execute function public.set_updated_at();

create trigger set_organization_members_updated_at
before update on public.organization_members
for each row execute function public.set_updated_at();

create trigger set_organization_invitations_updated_at
before update on public.organization_invitations
for each row execute function public.set_updated_at();

create trigger set_supplier_service_areas_updated_at
before update on public.supplier_service_areas
for each row execute function public.set_updated_at();

create trigger set_trucks_updated_at
before update on public.trucks
for each row execute function public.set_updated_at();

create trigger set_supplier_availability_updated_at
before update on public.supplier_availability
for each row execute function public.set_updated_at();

create trigger set_pour_requests_updated_at
before update on public.pour_requests
for each row execute function public.set_updated_at();

create trigger set_matches_updated_at
before update on public.matches
for each row execute function public.set_updated_at();

create trigger set_quotes_updated_at
before update on public.quotes
for each row execute function public.set_updated_at();

create trigger set_bookings_updated_at
before update on public.bookings
for each row execute function public.set_updated_at();

create trigger set_deliveries_updated_at
before update on public.deliveries
for each row execute function public.set_updated_at();

create trigger set_subscriptions_updated_at
before update on public.subscriptions
for each row execute function public.set_updated_at();

create trigger set_disputes_updated_at
before update on public.disputes
for each row execute function public.set_updated_at();

create trigger set_organization_location
before insert or update of latitude, longitude on public.organizations
for each row execute function public.set_organization_location();

create trigger set_supplier_service_area_location
before insert or update of center_latitude, center_longitude on public.supplier_service_areas
for each row execute function public.set_supplier_service_area_location();

create trigger set_truck_location
before insert or update of current_latitude, current_longitude on public.trucks
for each row execute function public.set_truck_location();

create trigger set_pour_request_location
before insert or update of latitude, longitude on public.pour_requests
for each row execute function public.set_pour_request_location();

create trigger sync_default_organization_membership
after insert or update of is_default on public.organization_members
for each row execute function public.sync_default_organization_membership();

create index organizations_type_status_idx
  on public.organizations (type, verification_status);

create index organizations_location_gix
  on public.organizations using gist (location);

create index profiles_email_idx
  on public.profiles (email);

create index profiles_primary_organization_idx
  on public.profiles (primary_organization_id);

create index organization_members_profile_idx
  on public.organization_members (profile_id);

create index organization_members_organization_role_idx
  on public.organization_members (organization_id, role);

create unique index organization_members_one_default_per_profile_idx
  on public.organization_members (profile_id)
  where is_default;

create index organization_invitations_email_status_idx
  on public.organization_invitations (invited_email, status);

create index organization_invitations_organization_status_idx
  on public.organization_invitations (organization_id, status);

create index supplier_service_areas_supplier_status_idx
  on public.supplier_service_areas (supplier_org_id, status);

create index supplier_service_areas_center_location_gix
  on public.supplier_service_areas using gist (center_location);

create index trucks_supplier_status_idx
  on public.trucks (supplier_org_id, status);

create index trucks_current_location_gix
  on public.trucks using gist (current_location);

create index supplier_availability_supplier_date_status_idx
  on public.supplier_availability (supplier_org_id, available_date, status);

create index supplier_availability_truck_date_idx
  on public.supplier_availability (truck_id, available_date);

create index supplier_availability_open_window_idx
  on public.supplier_availability (available_date, start_time, end_time)
  where status = 'open';

create index pour_requests_contractor_status_date_idx
  on public.pour_requests (contractor_org_id, status, requested_date);

create index pour_requests_status_requested_date_idx
  on public.pour_requests (status, requested_date);

create index pour_requests_job_site_location_gix
  on public.pour_requests using gist (job_site_location);

create index matches_pour_score_idx
  on public.matches (pour_request_id, score desc);

create index matches_supplier_status_idx
  on public.matches (supplier_org_id, status);

create index quotes_pour_status_idx
  on public.quotes (pour_request_id, status);

create index quotes_supplier_status_idx
  on public.quotes (supplier_org_id, status);

create index quotes_valid_until_idx
  on public.quotes (valid_until)
  where status = 'submitted';

create unique index quotes_one_open_supplier_quote_per_request_idx
  on public.quotes (pour_request_id, supplier_org_id)
  where status = 'submitted';

create index bookings_contractor_status_scheduled_idx
  on public.bookings (contractor_org_id, status, scheduled_at);

create index bookings_supplier_status_scheduled_idx
  on public.bookings (supplier_org_id, status, scheduled_at);

create index bookings_pour_request_idx
  on public.bookings (pour_request_id);

create unique index bookings_one_active_per_pour_request_idx
  on public.bookings (pour_request_id)
  where status not in ('completed', 'cancelled');

create index deliveries_booking_idx
  on public.deliveries (booking_id);

create index deliveries_truck_status_arrival_idx
  on public.deliveries (truck_id, status, scheduled_arrival_at);

create index deliveries_status_arrival_idx
  on public.deliveries (status, scheduled_arrival_at);

create index notifications_profile_unread_idx
  on public.notifications (profile_id, created_at desc)
  where read_at is null;

create index notifications_organization_unread_idx
  on public.notifications (organization_id, created_at desc)
  where read_at is null;

create index subscriptions_organization_status_idx
  on public.subscriptions (organization_id, status);

create unique index subscriptions_one_current_per_organization_idx
  on public.subscriptions (organization_id)
  where status in ('trialing', 'active', 'past_due', 'paused');

create index invoices_organization_created_idx
  on public.invoices (organization_id, created_at desc);

create index disputes_booking_status_idx
  on public.disputes (booking_id, status);

create index disputes_status_created_idx
  on public.disputes (status, created_at desc);

create index stripe_webhook_events_processed_idx
  on public.stripe_webhook_events (processed_at)
  where processed_at is null;

create index audit_logs_organization_created_idx
  on public.audit_logs (organization_id, created_at desc);

create index audit_logs_entity_idx
  on public.audit_logs (entity_table, entity_id);
