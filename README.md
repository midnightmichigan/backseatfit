# BackseatFit — 3-across car seat solver (MVP, Dec 29 2026)

**Problem:** Parents expecting a 3rd kid (or with 3 in seats) face a brutal puzzle: most benches are 51–56" usable, standard seats are 19–20" wide, and the wrong purchase costs $200–$550 — or they assume they need a new car. Existing help is static "narrow seats" lists and one-off forum answers. Nothing combined *your bench + your kids' ages/weights + seats you already own + budget* into ranked combinations with layout order and total cost.

**Product:** Static web app, no backend, no keys, $0 to run.
- Bench width input + vehicle presets (approx. rear hip room)
- 3 kids: age months + weight; under-24-months forced rear-facing in planner; infant carriers capped at 18 months
- Owned-seat checkboxes count $0
- Budget cap
- Solver: 21-seat database (width, modes, weight ranges, est. price), brute-force combinations × modes, puzzle-overlap credit for staggered shell heights, layout permutation scoring (RF middle, booster on door for buckle access), verdict + margin + buy list
- Landing + pricing ($0 free check / $9 full plan / $19 CPST review) + waitlist mailto; checkout-ready: set `data-checkout-url` on buttons to a Stripe/Ko-fi payment link and it goes live with no code change

**Run:** open `index.html`, or `python3 -m http.server --directory .` — verified HTTP 200, solver tested in Node (default family, tight 50" bench + $300 budget, owned-seat + budget, under-24 RF-only).

**Safety:** Estimates only. Every seat must install independently tight (<1" at belt path), center usually seat-belt install, follow both manuals, CPST check recommended. Backless-booster maturity/headrest note shown in results.

**First-dollar path:**
1. Deploy free (GitHub Pages) — parent lane, 5 minutes.
2. $9 full-plan payment link (Stripe already connected on Ko-fi account / Stripe Link) wired to `data-checkout-url`.
3. Distribution where the pain is voiced daily: r/Parenting, r/beyondthebump, r/CarSeats-style communities, 3-under-3 / twin+one Facebook groups, "will 3 car seats fit [car]" search SEO pages per vehicle (programmatic: one page per model from preset data).
4. Affiliate links on buy list (seat retailers) as second revenue line; CPST review upsell $19 with revenue share to a certified tech.
5. Expansion: stroller-trunk fit, 2-seat + adult, vehicle database from owner-submitted measurements (the data moat).

**Honest limits:** Seat widths/prices are manufacturer-listed estimates; real fit depends on bolsters, buckle stalks, contours. Database is 21 seats at MVP; vehicle presets are approximations — tape measure wins.
