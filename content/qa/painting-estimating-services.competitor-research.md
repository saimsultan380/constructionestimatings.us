# Competitor & SERP Gap Analysis: Painting Estimating Services

## 1. Search Intent & Keyword Classification
Commercial and residential painting subcontractors, GCs, and property managers searching `painting estimating services`, `paint takeoff service`, and `commercial painting estimator` want room-finish-schedule-driven surface measurements (`SF`, `LF`, `EA`), substrate-specific coat and theoretical gallon breakdowns, and transparent prep/access assumptions. Non-commercial queries from the raw keyword workbook (`painting estimator jobs` and `painting estimates absolutbleu.com`) were strictly excluded.

## 2. Weaknesses Identified on Legacy Page & Thin Competitor Pages
- **Over-Simplified Spread Rates & Coat Rules:** Thin pages assume one universal spread rate (e.g., 350 SF/gal everywhere) or assume every wall gets 1 primer + 2 finish coats regardless of Division 09 specs or porous CMU block-filler requirements.
- **Unaddressed Opening Deductions & Repaint Prep Limits:** Few pages explain how large curtain-wall/storefront openings vs. standard doors/frames are handled, or honestly note that PDF drawings cannot reveal concealed peeling paint, moisture damage, or lead/asbestos hazards on existing structures.
- **Template Redundancy:** Legacy `PaintingView.tsx` split pricing/factors/audiences/why into five overlapping boilerplate sections and listed 10 state rows on a nationwide page.

## 3. Upgrades Applied on `/painting-estimating-services/`
- Built a 6-bucket operational scope structure covering Interior Walls/Ceilings/Exposed Deck, Doors/Frames/Trim/Wallcoverings (`09 72 00`), Exterior Facades by Elevation & Height, Surface Prep/Caulking/Masking, Primers & High-Performance Coatings (`09 91 00`, `09 93 00`, `09 96 00`, `09 97 00`), and Lifts/Scaffolding/Access Factors.
- Added a verified unit & gallon calculation section with a worked formula example (`2,400 SF x 2 coats = 4,800 coat-SF / 300 SF/gal = 16.0 theoretical gallons` net before separate spray/roller loss).
- Included a dedicated apples-to-apples table showing how GCs, owners, and estimators `compare exterior painting bids` across prep, primers, substrate splits, lifts, and exclusions.
- Consolidated duplicate pricing/boilerplate sections and verified all contextual links to Drywall, Flooring, Fireproofing, Waterproofing, Renovation, Commercial, Industrial, Residential, Takeoff, and Pricing pages.
