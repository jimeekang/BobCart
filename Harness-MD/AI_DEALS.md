# AI And Deals Harness

This file governs AI meal generation, weekly deals, matching, and substitutions.

## AI Rules

- Inputs use Zod schemas.
- Outputs use JSON schema.
- Store `prompt_version` for every generated meal plan.
- Store `estimated_total_aud` and `price_confidence`.
- AI may use recipes, ingredients, price observations, approved weekly deals, and approved ingredient-product matches.
- AI must not invent retailer prices, weekly deals, source dates, stock status, allergy certainty, religious suitability, or medical advice.
- AI failure returns deterministic fallback meal plan data and a retryable error state.

## Deal Source Priority

- Retailer or partner approved feed.
- Licensed grocery data provider.
- Affiliate or partner programme.
- Admin fallback import for failed or missing regions.
- User-reported deal after admin approval.

## Forbidden Data Collection

- Unauthorized scraping.
- Reverse-engineered private APIs.
- Retailer account automated login.
- Client-side collection from retailer websites.
- Long-term exact address or GPS storage.

## Matching Rules

- Match starts from `shopping_list_items.ingredient_id`.
- Use approved `ingredient_product_matches`.
- Filter `weekly_deals` by selected store, deal region, postcode, valid window, and active status.
- Priority order: store-level, region-level, postcode-level, national/default.
- Sort by saving percent, current price, location specificity, and match confidence.
- Low-confidence substitute matches display as `비슷한 상품`.
- Restriction conflict warning takes priority over deal badge.

## Sync Rules

- Start with Sydney, Melbourne, Brisbane, active user regions, and recent failure regions.
- Cron runs UTC and computes retailer business windows in `Australia/Sydney`.
- Every sync writes `deal_sync_runs`.
- Expired deals are hidden from current UI and retained for audit.
- Raw provider payloads are admin/server-only.

## Substitution Rules

- `make_it_cheaper` selects lower estimated cost without violating restrictions.
- `make_it_available` selects common Australian supermarket alternatives.
- `restriction_safe_swap` avoids known conflicts and marks uncertain labels as `needs_check`.
- `deal_backed_swap` uses approved active deals only.

