# Database Harness

This file governs Supabase schema, migrations, RLS, seed data, and database tests.

## Migration Order

- Auth-linked user tables.
- Preferences and store preferences.
- Ingredients, recipes, recipe ingredients, price observations.
- Retailer stores, deal regions, sync targets.
- Retailer products, weekly deals, ingredient-product matches, sync runs.
- Meal plans, shopping lists, shopping list items.
- Feedback and subscriptions.

## User-Owned Tables

- `profiles`
- `user_preferences`
- `user_store_preferences`
- `meal_plans`
- `shopping_lists`
- `shopping_list_items`
- `feedback`
- `subscriptions`

## Public Read-Only Tables

- `ingredients`
- `recipes`
- `recipe_ingredients`
- `price_observations`
- `retailer_stores`
- `deal_regions`
- `retailer_products`
- `weekly_deals`
- `ingredient_product_matches`

## Server/Admin-Only Tables

- `deal_sync_targets`
- `deal_sync_runs`

## Required Relations

- `profiles.id` references `auth.users.id`.
- `meal_plans.user_id` references `profiles.id`.
- `shopping_lists.meal_plan_id` references `meal_plans.id`.
- `shopping_list_items.shopping_list_id` references `shopping_lists.id`.
- `shopping_list_items.best_deal_id` references `weekly_deals.id`.
- `weekly_deals.retailer_product_id` references `retailer_products.id`.
- `ingredient_product_matches.ingredient_id` references `ingredients.id`.
- `ingredient_product_matches.retailer_product_id` references `retailer_products.id`.

## Price Trust Fields

- `estimated`
- `confidence`
- `source_type`
- `source_updated_at`
- `valid_from`
- `valid_to`
- `user_price_aud`
- `deal_badge_snapshot`

## RLS Requirements

- Users can read and mutate only their own user-owned rows.
- Public read-only tables allow client read and deny client write.
- Server/admin-only tables deny all client access.
- Service role performs sync, admin import, admin review, and webhook writes.
- `deal_sync_runs.raw_payload` stays server/admin-only.

## Database Tests

- Cross-user reads fail.
- Cross-user writes fail.
- Public reads succeed.
- Public writes fail.
- Expired deals are excluded from active deal queries.
- Service-role-only writes are rejected for anonymous and authenticated clients.

