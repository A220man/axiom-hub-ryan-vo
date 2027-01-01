# Changelog

## 1.11.0 — work-in-progress checkpoint

Partial code published for continued development. Known issues: STATUS.md.

## 1.10.1 — work-in-progress checkpoint

- Fixed deterministic token sorting in DESIGN.md generation
  - The `_generate_tokens_reference` method in `backend/app/services/design_document.py` now uses `sorted()` with `_typography_sort_key` for typography tokens, ensuring consistent alphabetical ordering across runs
  - Previously, typography tokens were sorted using `_spacing_sort_key`, which sorted numerically instead of by the standard typography scale order (xs, sm, base, lg, xl, 2xl, 3xl, 4xl, 5xl)
  - This fix ensures typography tokens follow the correct visual scale order in the generated DESIGN.md
- Added `test_typography_sort_key_correctness` test verifying `_typography_sort_key` behavior
  - Confirms known typography scale tokens sort in standard scale order
  - Confirms unknown tokens sort after known ones, alphabetically
  - Confirms numeric/custom tokens sort after known typography scale tokens
# Changelog

## 1.10.0 — work-in-progress checkpoint

Partial code published for continued development. Known issues: STATUS.md.

## 1.9.0 — work-in-progress checkpoint

Partial code published for continued development. Known issues: STATUS.md.

## 1.8.1 — work-in-progress checkpoint

- Fixed deterministic token sorting in DESIGN.md generation
  - The `_generate_tokens_reference` method in `backend/app/services/design_document.py` now uses `sorted()` with `_typography_sort_key` for typography tokens, ensuring consistent alphabetical ordering across runs
  - Previously, typography tokens were output in insertion order, causing non-deterministic DESIGN.md output
  - Added `_typography_sort_key()` method that maps known typography scale tokens (`xs`, `sm`, `base`, `lg`, `xl`, `2xl`, `3xl`, `4xl`, `5xl`) to their standard scale positions for correct sorting
  - Updated `_generate_typography()` and `_generate_tokens_reference()` to use the new sorting key

## 1.8.0 — work-in-progress checkpoint

Partial code published for continued development. Known issues: STATUS.md.

## 1.7.0 — work-in-progress checkpoint

Partial code published for continued development. Known issues: STATUS.md.

## 1.6.0 — work-in-progress checkpoint

Partial code published for continued development. Known issues: STATUS.md.

## 1.5.0 — work-in-progress checkpoint

Partial code published for continued development. Known issues: STATUS.md.

## 1.4.1 — work-in-progress checkpoint

- Fixed deterministic token sorting in DESIGN.md generation
  - The `_generate_tokens_reference` method in `backend/app/services/design_document.py` now uses `sorted()` with `_spacing_sort_key` for typography tokens, ensuring consistent alphabetical ordering across runs
  - Previously, typography tokens were output in insertion order, causing non-deterministic DESIGN.md output

## 1.4.0 — work-in-progress checkpoint

Partial code published for continued development. Known issues: STATUS.md.
