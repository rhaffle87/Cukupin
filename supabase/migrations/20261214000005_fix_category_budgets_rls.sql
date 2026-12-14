-- Ensure authenticated users can read and manage their own category budgets under RLS
alter table public.category_budgets enable row level security;

grant select, insert, update, delete on table public.category_budgets to authenticated;

do $$ begin
  create policy "Users can view their own category budgets"
    on public.category_budgets for select to authenticated
    using ((select auth.uid()) = user_id);
exception when duplicate_object then null; end $$;

do $$ begin
  create policy "Users can insert their own category budgets"
    on public.category_budgets for insert to authenticated
    with check ((select auth.uid()) = user_id);
exception when duplicate_object then null; end $$;

do $$ begin
  create policy "Users can update their own category budgets"
    on public.category_budgets for update to authenticated
    using ((select auth.uid()) = user_id)
    with check ((select auth.uid()) = user_id);
exception when duplicate_object then null; end $$;

do $$ begin
  create policy "Users can delete their own category budgets"
    on public.category_budgets for delete to authenticated
    using ((select auth.uid()) = user_id);
exception when duplicate_object then null; end $$;
