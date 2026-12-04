-- Migration: Dual-Ledger Scope (80% Business/UMKM : 20% Personal)
-- Adds `scope` ('business' | 'personal') to all core tables with safe defaults ('business')

ALTER TABLE public.transactions
  ADD COLUMN IF NOT EXISTS scope TEXT NOT NULL DEFAULT 'business'
  CHECK (scope IN ('business', 'personal'));

ALTER TABLE public.saving_goals
  ADD COLUMN IF NOT EXISTS scope TEXT NOT NULL DEFAULT 'business'
  CHECK (scope IN ('business', 'personal'));

ALTER TABLE public.wishlist
  ADD COLUMN IF NOT EXISTS scope TEXT NOT NULL DEFAULT 'business'
  CHECK (scope IN ('business', 'personal'));

ALTER TABLE public.recurring_bills
  ADD COLUMN IF NOT EXISTS scope TEXT NOT NULL DEFAULT 'business'
  CHECK (scope IN ('business', 'personal'));

ALTER TABLE public.category_budgets
  ADD COLUMN IF NOT EXISTS scope TEXT NOT NULL DEFAULT 'business'
  CHECK (scope IN ('business', 'personal'));

ALTER TABLE public.category_budgets
  DROP CONSTRAINT IF EXISTS unique_user_category_budget;

ALTER TABLE public.category_budgets
  DROP CONSTRAINT IF EXISTS unique_user_scope_category_budget;

ALTER TABLE public.category_budgets
  ADD CONSTRAINT unique_user_scope_category_budget UNIQUE (user_id, scope, category);

CREATE INDEX IF NOT EXISTS transactions_user_scope_date_idx
  ON public.transactions(user_id, scope, transaction_date DESC);

CREATE INDEX IF NOT EXISTS saving_goals_user_scope_idx
  ON public.saving_goals(user_id, scope);

CREATE INDEX IF NOT EXISTS wishlist_user_scope_idx
  ON public.wishlist(user_id, scope);

CREATE INDEX IF NOT EXISTS recurring_bills_user_scope_idx
  ON public.recurring_bills(user_id, scope);

CREATE INDEX IF NOT EXISTS category_budgets_user_scope_idx
  ON public.category_budgets(user_id, scope);
