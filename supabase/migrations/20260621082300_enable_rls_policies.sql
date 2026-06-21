-- BatchBoss Row Level Security policies.
-- Service-role backend jobs and Stripe webhooks bypass RLS. Authenticated users
-- are constrained by tenant membership, marketplace participation, and role.

alter table public.organizations enable row level security;
alter table public.profiles enable row level security;
alter table public.organization_members enable row level security;
alter table public.organization_invitations enable row level security;
alter table public.supplier_service_areas enable row level security;
alter table public.trucks enable row level security;
alter table public.supplier_availability enable row level security;
alter table public.pour_requests enable row level security;
alter table public.matches enable row level security;
alter table public.quotes enable row level security;
alter table public.bookings enable row level security;
alter table public.deliveries enable row level security;
alter table public.notifications enable row level security;
alter table public.subscriptions enable row level security;
alter table public.invoices enable row level security;
alter table public.disputes enable row level security;
alter table public.stripe_webhook_events enable row level security;
alter table public.audit_logs enable row level security;

create policy "organizations_select_visible"
on public.organizations
for select
to authenticated
using (
  public.is_platform_admin()
  or public.is_org_member(id)
  or (type in ('supplier', 'hybrid') and verification_status = 'verified')
  or exists (
    select 1
    from public.pour_requests pr
    where pr.contractor_org_id = organizations.id
      and public.can_view_pour_request(pr.id)
  )
  or exists (
    select 1
    from public.bookings b
    where (b.contractor_org_id = organizations.id or b.supplier_org_id = organizations.id)
      and public.can_view_booking(b.id)
  )
);

create policy "organizations_insert_authenticated"
on public.organizations
for insert
to authenticated
with check (
  public.is_platform_admin()
  or type in ('contractor', 'supplier', 'dispatcher', 'hybrid')
);

create policy "organizations_update_managers"
on public.organizations
for update
to authenticated
using (public.can_manage_org(id))
with check (public.can_manage_org(id));

create policy "organizations_delete_platform_admins"
on public.organizations
for delete
to authenticated
using (public.is_platform_admin());

create policy "profiles_select_visible"
on public.profiles
for select
to authenticated
using (public.shares_org_with_profile(id));

create policy "profiles_insert_self"
on public.profiles
for insert
to authenticated
with check (id = auth.uid());

create policy "profiles_update_self"
on public.profiles
for update
to authenticated
using (id = auth.uid())
with check (
  id = auth.uid()
  and role = (
    select p.role
    from public.profiles p
    where p.id = auth.uid()
  )
  and (
    primary_organization_id is null
    or public.is_org_member(primary_organization_id)
  )
);

create policy "profiles_update_platform_admins"
on public.profiles
for update
to authenticated
using (public.is_platform_admin())
with check (public.is_platform_admin());

create policy "organization_members_select_members"
on public.organization_members
for select
to authenticated
using (
  public.is_platform_admin()
  or public.is_org_member(organization_id)
);

create policy "organization_members_insert_managers_or_first_owner"
on public.organization_members
for insert
to authenticated
with check (
  public.is_platform_admin()
  or public.can_manage_org(organization_id)
  or (
    profile_id = auth.uid()
    and role = 'owner'
    and not public.organization_has_members(organization_id)
  )
);

create policy "organization_members_update_managers"
on public.organization_members
for update
to authenticated
using (public.can_manage_org(organization_id))
with check (public.can_manage_org(organization_id));

create policy "organization_members_delete_managers"
on public.organization_members
for delete
to authenticated
using (public.can_manage_org(organization_id));

create policy "organization_invitations_select_managers_or_invitees"
on public.organization_invitations
for select
to authenticated
using (
  public.can_manage_org(organization_id)
  or invited_email = (
    select p.email
    from public.profiles p
    where p.id = auth.uid()
  )
);

create policy "organization_invitations_insert_managers"
on public.organization_invitations
for insert
to authenticated
with check (public.can_manage_org(organization_id));

create policy "organization_invitations_update_managers"
on public.organization_invitations
for update
to authenticated
using (public.can_manage_org(organization_id))
with check (public.can_manage_org(organization_id));

create policy "organization_invitations_delete_managers"
on public.organization_invitations
for delete
to authenticated
using (public.can_manage_org(organization_id));

create policy "supplier_service_areas_select_members"
on public.supplier_service_areas
for select
to authenticated
using (
  public.is_platform_admin()
  or public.is_org_member(supplier_org_id)
);

create policy "supplier_service_areas_insert_managers"
on public.supplier_service_areas
for insert
to authenticated
with check (public.can_manage_org(supplier_org_id));

create policy "supplier_service_areas_update_managers"
on public.supplier_service_areas
for update
to authenticated
using (public.can_manage_org(supplier_org_id))
with check (public.can_manage_org(supplier_org_id));

create policy "supplier_service_areas_delete_managers"
on public.supplier_service_areas
for delete
to authenticated
using (public.can_manage_org(supplier_org_id));

create policy "trucks_select_supplier_members_or_booking_parties"
on public.trucks
for select
to authenticated
using (
  public.is_platform_admin()
  or public.is_org_member(supplier_org_id)
  or exists (
    select 1
    from public.deliveries d
    join public.bookings b on b.id = d.booking_id
    where d.truck_id = trucks.id
      and public.can_view_booking(b.id)
  )
);

create policy "trucks_insert_managers"
on public.trucks
for insert
to authenticated
with check (public.can_manage_org(supplier_org_id));

create policy "trucks_update_dispatchers"
on public.trucks
for update
to authenticated
using (public.can_dispatch_for_org(supplier_org_id))
with check (public.can_dispatch_for_org(supplier_org_id));

create policy "trucks_delete_managers"
on public.trucks
for delete
to authenticated
using (public.can_manage_org(supplier_org_id));

create policy "supplier_availability_select_supplier_members"
on public.supplier_availability
for select
to authenticated
using (
  public.is_platform_admin()
  or public.is_org_member(supplier_org_id)
);

create policy "supplier_availability_insert_dispatchers"
on public.supplier_availability
for insert
to authenticated
with check (
  public.can_dispatch_for_org(supplier_org_id)
  and (
    truck_id is null
    or exists (
      select 1
      from public.trucks t
      where t.id = supplier_availability.truck_id
        and t.supplier_org_id = supplier_availability.supplier_org_id
    )
  )
);

create policy "supplier_availability_update_dispatchers"
on public.supplier_availability
for update
to authenticated
using (public.can_dispatch_for_org(supplier_org_id))
with check (
  public.can_dispatch_for_org(supplier_org_id)
  and (
    truck_id is null
    or exists (
      select 1
      from public.trucks t
      where t.id = supplier_availability.truck_id
        and t.supplier_org_id = supplier_availability.supplier_org_id
    )
  )
);

create policy "supplier_availability_delete_dispatchers"
on public.supplier_availability
for delete
to authenticated
using (public.can_dispatch_for_org(supplier_org_id));

create policy "pour_requests_select_parties"
on public.pour_requests
for select
to authenticated
using (public.can_view_pour_request(id));

create policy "pour_requests_insert_contractors"
on public.pour_requests
for insert
to authenticated
with check (
  created_by_profile_id = auth.uid()
  and public.is_org_member(contractor_org_id)
  and exists (
    select 1
    from public.organizations o
    where o.id = pour_requests.contractor_org_id
      and o.type in ('contractor', 'hybrid')
  )
);

create policy "pour_requests_update_contractors"
on public.pour_requests
for update
to authenticated
using (
  public.is_platform_admin()
  or public.is_org_member(contractor_org_id)
)
with check (
  public.is_platform_admin()
  or public.is_org_member(contractor_org_id)
);

create policy "pour_requests_delete_draft_contractors"
on public.pour_requests
for delete
to authenticated
using (
  public.is_platform_admin()
  or (
    public.is_org_member(contractor_org_id)
    and status = 'draft'
  )
);

create policy "matches_select_parties"
on public.matches
for select
to authenticated
using (
  public.is_platform_admin()
  or public.is_org_member(supplier_org_id)
  or exists (
    select 1
    from public.pour_requests pr
    where pr.id = matches.pour_request_id
      and public.is_org_member(pr.contractor_org_id)
  )
);

create policy "matches_insert_platform_admins"
on public.matches
for insert
to authenticated
with check (public.is_platform_admin());

create policy "matches_update_platform_admins"
on public.matches
for update
to authenticated
using (public.is_platform_admin())
with check (public.is_platform_admin());

create policy "matches_delete_platform_admins"
on public.matches
for delete
to authenticated
using (public.is_platform_admin());

create policy "quotes_select_parties"
on public.quotes
for select
to authenticated
using (
  public.is_platform_admin()
  or public.is_org_member(supplier_org_id)
  or exists (
    select 1
    from public.pour_requests pr
    where pr.id = quotes.pour_request_id
      and public.is_org_member(pr.contractor_org_id)
  )
);

create policy "quotes_insert_matched_suppliers"
on public.quotes
for insert
to authenticated
with check (
  submitted_by_profile_id = auth.uid()
  and public.is_org_member(supplier_org_id)
  and exists (
    select 1
    from public.matches m
    where m.pour_request_id = quotes.pour_request_id
      and m.supplier_org_id = quotes.supplier_org_id
  )
);

create policy "quotes_update_supplier_or_admin"
on public.quotes
for update
to authenticated
using (
  public.is_platform_admin()
  or (
    public.is_org_member(supplier_org_id)
    and status in ('submitted', 'withdrawn', 'expired')
  )
)
with check (
  public.is_platform_admin()
  or (
    public.is_org_member(supplier_org_id)
    and status in ('submitted', 'withdrawn', 'expired')
  )
);

create policy "quotes_delete_platform_admins"
on public.quotes
for delete
to authenticated
using (public.is_platform_admin());

create policy "bookings_select_parties"
on public.bookings
for select
to authenticated
using (public.can_view_booking(id));

create policy "bookings_insert_contractors_accepting_quotes"
on public.bookings
for insert
to authenticated
with check (
  public.is_platform_admin()
  or exists (
    select 1
    from public.quotes q
    join public.pour_requests pr on pr.id = q.pour_request_id
    where q.id = bookings.quote_id
      and pr.id = bookings.pour_request_id
      and pr.contractor_org_id = bookings.contractor_org_id
      and q.supplier_org_id = bookings.supplier_org_id
      and q.status = 'submitted'
      and public.is_org_member(pr.contractor_org_id)
  )
);

create policy "bookings_update_parties"
on public.bookings
for update
to authenticated
using (
  public.is_platform_admin()
  or public.is_org_member(contractor_org_id)
  or public.can_dispatch_for_org(supplier_org_id)
)
with check (
  public.is_platform_admin()
  or public.is_org_member(contractor_org_id)
  or public.can_dispatch_for_org(supplier_org_id)
);

create policy "bookings_delete_platform_admins"
on public.bookings
for delete
to authenticated
using (public.is_platform_admin());

create policy "deliveries_select_booking_parties"
on public.deliveries
for select
to authenticated
using (public.can_view_booking(booking_id));

create policy "deliveries_insert_supplier_dispatchers"
on public.deliveries
for insert
to authenticated
with check (
  exists (
    select 1
    from public.bookings b
    where b.id = deliveries.booking_id
      and public.can_dispatch_for_org(b.supplier_org_id)
      and (
        deliveries.truck_id is null
        or exists (
          select 1
          from public.trucks t
          where t.id = deliveries.truck_id
            and t.supplier_org_id = b.supplier_org_id
        )
      )
  )
);

create policy "deliveries_update_supplier_dispatchers"
on public.deliveries
for update
to authenticated
using (
  exists (
    select 1
    from public.bookings b
    where b.id = deliveries.booking_id
      and public.can_dispatch_for_org(b.supplier_org_id)
  )
)
with check (
  exists (
    select 1
    from public.bookings b
    where b.id = deliveries.booking_id
      and public.can_dispatch_for_org(b.supplier_org_id)
      and (
        deliveries.truck_id is null
        or exists (
          select 1
          from public.trucks t
          where t.id = deliveries.truck_id
            and t.supplier_org_id = b.supplier_org_id
        )
      )
  )
);

create policy "deliveries_delete_supplier_dispatchers"
on public.deliveries
for delete
to authenticated
using (
  exists (
    select 1
    from public.bookings b
    where b.id = deliveries.booking_id
      and public.can_dispatch_for_org(b.supplier_org_id)
  )
);

create policy "notifications_select_recipients"
on public.notifications
for select
to authenticated
using (
  public.is_platform_admin()
  or profile_id = auth.uid()
  or (
    organization_id is not null
    and public.is_org_member(organization_id)
  )
);

create policy "notifications_insert_platform_admins"
on public.notifications
for insert
to authenticated
with check (public.is_platform_admin());

create policy "notifications_update_recipients"
on public.notifications
for update
to authenticated
using (
  public.is_platform_admin()
  or profile_id = auth.uid()
  or (
    organization_id is not null
    and public.is_org_member(organization_id)
  )
)
with check (
  public.is_platform_admin()
  or profile_id = auth.uid()
  or (
    organization_id is not null
    and public.is_org_member(organization_id)
  )
);

create policy "notifications_delete_platform_admins"
on public.notifications
for delete
to authenticated
using (public.is_platform_admin());

create policy "subscriptions_select_billing_roles"
on public.subscriptions
for select
to authenticated
using (public.can_view_billing(organization_id));

create policy "subscriptions_write_platform_admins"
on public.subscriptions
for all
to authenticated
using (public.is_platform_admin())
with check (public.is_platform_admin());

create policy "invoices_select_billing_roles"
on public.invoices
for select
to authenticated
using (public.can_view_billing(organization_id));

create policy "invoices_write_platform_admins"
on public.invoices
for all
to authenticated
using (public.is_platform_admin())
with check (public.is_platform_admin());

create policy "disputes_select_booking_parties"
on public.disputes
for select
to authenticated
using (public.can_view_booking(booking_id));

create policy "disputes_insert_booking_parties"
on public.disputes
for insert
to authenticated
with check (
  opened_by_profile_id = auth.uid()
  and public.can_view_booking(booking_id)
);

create policy "disputes_update_platform_admins"
on public.disputes
for update
to authenticated
using (public.is_platform_admin())
with check (public.is_platform_admin());

create policy "disputes_delete_platform_admins"
on public.disputes
for delete
to authenticated
using (public.is_platform_admin());

create policy "stripe_webhook_events_select_platform_admins"
on public.stripe_webhook_events
for select
to authenticated
using (public.is_platform_admin());

create policy "audit_logs_select_platform_admins_or_org_managers"
on public.audit_logs
for select
to authenticated
using (
  public.is_platform_admin()
  or (
    organization_id is not null
    and public.can_manage_org(organization_id)
  )
);

create policy "audit_logs_insert_platform_admins"
on public.audit_logs
for insert
to authenticated
with check (public.is_platform_admin());

grant usage on schema public to anon, authenticated, service_role;
grant all on all tables in schema public to service_role;
grant select, insert, update, delete on public.organizations to authenticated;
grant select, insert, update on public.profiles to authenticated;
grant select, insert, update, delete on public.organization_members to authenticated;
grant select, insert, update, delete on public.organization_invitations to authenticated;
grant select, insert, update, delete on public.supplier_service_areas to authenticated;
grant select, insert, update, delete on public.trucks to authenticated;
grant select, insert, update, delete on public.supplier_availability to authenticated;
grant select, insert, update, delete on public.pour_requests to authenticated;
grant select, insert, update, delete on public.matches to authenticated;
grant select, insert, update, delete on public.quotes to authenticated;
grant select, insert, update, delete on public.bookings to authenticated;
grant select, insert, update, delete on public.deliveries to authenticated;
grant select, insert, update, delete on public.notifications to authenticated;
grant select, insert, update, delete on public.subscriptions to authenticated;
grant select, insert, update, delete on public.invoices to authenticated;
grant select, insert, update, delete on public.disputes to authenticated;
grant select on public.stripe_webhook_events to authenticated;
grant select, insert on public.audit_logs to authenticated;
