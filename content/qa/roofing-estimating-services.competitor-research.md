# Competitor & SERP Gap Analysis: Roofing Estimating Services

## 1. Search Intent & Competitor Patterns
Top-ranking service pages for `roofing estimating services`, `commercial roofing estimates`, and `roofing takeoff services` serve roofing subcontractors, commercial roofing estimators, general contractors, and roofing material distributors. Strong pages separate steep-slope residential assemblies from commercial low-slope membrane systems rather than listing roofing materials in one undifferentiated bullet block.

## 2. Weaknesses Identified on Legacy Page & Competing Thin Pages
- **Repetitive Layout Bloat:** Legacy `RoofingView.tsx` rendered `<RelatedLinks cluster="envelope" />` nine times on a single URL, duplicated two separate pricing tables, and included a 10-row state keyword list on a nationwide service page.
- **Missing Pitch-to-Square Math:** Competitors frequently mention "squares" without showing how horizontal PDF plan footprints convert via `sqrt(12^2 + Rise^2) / 12` into pitched surface area (`1 SQ = 100 SF`).
- **Blurry Re-Roof & Coating Scope:** Thin pages lump roof coatings and commercial tear-offs into generic bullet lists without addressing spread-rate gallon conversions (`07 56 00` / `07 57 00`), tear-off vs. recover separation, or honest handling of concealed wet insulation and deck damage.

## 3. Upgrades Applied on `/roofing-estimating-services/`
- Added a dedicated 6-group assembly breakdown (Steep-Slope Shingle/Tile/Slate, Commercial Single-Ply TPO/PVC/EPDM & Mod-Bit/BUR, Standing-Seam & Metal Panels, Tapered Polyiso & Cover Boards, Sheet Metal Flashing/Parapets/Drainage, and Roof Coatings & Commercial Re-Roofing).
- Added a verified Pitch Multiplier & Roofing Square conversion table plus worked `6/12` pitch example (`1,200 SF x 1.118 = 1,342 SF = 13.42 SQ` net before separate waste/lap lines).
- Structured commercial scope by CSI MasterFormat Division 07 (`07 22 16` through `07 72 00`) and clearly differentiated quantity-only roofing takeoffs from full ZIP-code priced cost estimates.
- Enforced strict scope boundaries: remote plan-based estimating only (no roof installation, physical climbs, drone flights, or public adjusting) and honest 24 to 48 hour standard turnaround qualification.
