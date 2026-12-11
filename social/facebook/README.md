# Facebook page kit: Timeless Turf Restoration

Historical draft Facebook materials retained for reference: a cover banner, a profile picture, page details and six posts with captions, plus the Google Business Profile logo and cover. Some images still have an older wordmark. Use the new December 2026 client review pack for current draft artwork, and have Ty and Brian review every caption and price before posting. These files do not establish that a Page or Business Profile has been created or updated.

| File | Size | Use |
|---|---|---|
| `cover-1640x624.png` | 1640×624 | Cover photo: a sharp photo on the left, the logo (with a white outline) and tagline on the right, clear of the profile picture and the phone crop. |
| `profile-picture-720.png` | 720×720 | Profile picture: the logo centred on its enclosing circle, so Facebook's round crop clips nothing. |
| `google-business-logo-720.png` | 720×720 | Google Business Profile logo (same image). |
| `google-business-cover-1400x788.jpg` | 1400×788 | Google Business Profile cover: a photo with no text, which is what Google recommends. |
| `post-1-meet-brian.png` … `post-6-memberships.png` | 1080×1350 | Post images, 4:5 so they fill the feed on phones. |
| `kit.html` | | Download buttons for every image, copy buttons for every caption and page detail. |

The profile picture, Google logo, `src/logo-sticker.png` and the website's logo, favicon and share image all come from `python3 scripts/brand-assets.py`, which reads `brand/logo-source.png`. To change a graphic, edit `src/banner.html` or `src/posts.html`, then run `bash social/facebook/src/render.sh` from the repo root. After editing anything below, run `python3 social/facebook/src/kit.py` to rebuild `kit.html`; it reads this file.

## Before it goes live

- **Name.** The current website uses "TIMELESS Turf Restoration". The suggested Page name below is "Timeless Turf Restoration".
- **Phone.** 303-349-2368 is the Grass & Greens number. It appears only in the captions and the contact field, not in any image, so switching to the 843 number later means editing text, not redoing graphics.
- **Website.** The website is live at https://timelessturfrestoration.com/. Use that address in the website field and link to the matching service or quote page in a post.
- **Logo.** The doodle logo is in. Every logo file is generated from `brand/logo-source.png`, so a revised logo means replacing that file and running `python3 scripts/brand-assets.py`. The post images still carry the older gold "TIMELESS" wordmark in their footer strip.
- **Photos.** This older image kit uses lawns and greens Brian built. The current website also has cleaning photos in `public/assets/img/jobs/`, with factual captions in `src/data/jobs.ts`. Use the actual cleaning photos for cleaning proof, keeping their full before/after context. Towns, dates and customer identities need Brian's confirmation.

## Page setup

**Page name:** Timeless Turf Restoration

**Categories:** start typing and choose the closest matches: Lawn & Garden Service, Cleaning Service, Home Service.

**Bio (101 characters max):**

```text
Artificial turf cleaning, pet odor removal & putting green restoration. Shallotte, NC to Burgess, SC.
```

**Details / About:**

```text
Timeless Turf Restoration cleans, treats and restores artificial turf and synthetic putting greens from Shallotte, NC to Burgess, SC. Owner Brian has 13 years in turf and putting greens. Priced by square footage, never by the hour.
```

**Specialties (up to 10; each description 150 characters max):**

1. **Artificial Turf Cleaning**: Deep cleaning through the blades, backing and infill. Debris removed, turf blown, power brushed, rinsed at low pressure and groomed.
2. **Pet Odor Removal**: Urine smell treated at the source. We flush the infill, break the residue down with an enzyme treatment, then apply an antimicrobial.
3. **Putting Green Restoration**: Greens brought back to a true roll: cleared and brushed, cups and fringe cleaned, top-dressed with kiln-dried green sand and rolled.
4. **Algae, Moss & Mold Removal**: Algae, moss and mold in shady, damp spots treated with a turf-safe algaecide, never bleach, then brushed and rinsed.
5. **Antimicrobial Sanitizing**: Antimicrobial treatment after cleaning for pet yards, play areas and busy turf, aimed at the bacteria that cause odor.
6. **Infill Replenishment**: Infill measured, redistributed and topped up, or replaced with odor-control infill in pet areas, so fibers stand up and turf drains.
7. **Power Brushing**: Matted walking paths and flattened fibers brushed against the grain to stand them back up. No wire brushes or metal rakes.
8. **Turf Repair**: Open seams re-taped and glued, loose edges re-secured, and burned or damaged spots cut out and patched.
9. **Hard Water & Stain Removal**: White crust from well water or dried salt removed with a mild descaler, never muriatic acid, plus deep stain treatment.
10. **Storm & Seasonal Cleanup**: Pollen, oak leaves, storm sand and salt cleared. Debris removed, salt and sand flushed, infill re-leveled, seams and edges checked.

**Contact:** phone 303-349-2368 · email timelessgrass@gmail.com · website: https://timelessturfrestoration.com/

**Location:** a service-area business. Don't show a street address. Add up to 10 service areas: Myrtle Beach SC, North Myrtle Beach SC, Conway SC, Surfside Beach SC, Murrells Inlet SC, Little River SC, Longs SC, Loris SC, Shallotte NC, Sunset Beach NC.

**Hours:** leave off until Brian confirms them.

**Action button:** Call now. Use Send message instead only if someone will answer Messenger the same day.

## Posts

Publish them in order, then pin post 1 to the top of the Page. Post 5 is seasonal and fits September and October; swap it for a pollen-season post next spring.

### Post 1 · Meet Brian

Image: `post-1-meet-brian.png`

Tip: Pin this one to the top of the Page.

```text
Hi, I'm Brian, the owner of Timeless Turf Restoration.

I've spent 13 years building artificial turf and putting greens. This company is the other half of that work: cleaning, treating and restoring turf that's already in the ground, from Shallotte, NC to Burgess, SC.

What I do:
• Deep cleaning through the blades, backing and infill
• Pet odor treated at the source, not covered up with fragrance
• Algae and mold treatment for shady, damp spots
• Putting greens brought back to a true roll
• Infill top-ups and seam and edge repairs

Every job is priced by square footage, never by the hour, and I don't leave until it's blown clean.

Call or text 303-349-2368 for a quote. A couple of photos of your turf help me get the price right the first time.

Pictured: a backyard green I built.

#GrandStrand #MyrtleBeach #ArtificialTurf
```

### Post 2 · Pet odor

Image: `post-2-pet-odor.png`

```text
Hosed the turf down and it still smells like dog pee the next morning? Here's why.

The smell isn't on the grass. Urine drains through the blades in seconds and dries in the infill and on the backing underneath. Bacteria break it down into ammonia, and on a humid morning that smell comes right back up.

Why the usual fixes don't last:
• Hosing rinses the surface, leaves the residue, and adds the moisture the bacteria need
• Deodorizer sprays cover the ammonia with fragrance until the fragrance fades
• Vinegar neutralizes a little on top but never reaches the infill
• Bleach lightens the fibers, damages the backing and still leaves the residue

What works is flushing the infill, breaking the residue down with an enzyme treatment, and treating the bacteria with an antimicrobial. That's part of every Premium Restoration.

Got a corner your dog has claimed? Text a photo to 303-349-2368 and I'll tell you what it needs.

#PetTurf #MyrtleBeach #DogOwners
```

### Post 3 · Pricing

Image: `post-3-pricing.png`

```text
What does turf cleaning cost? Here's the whole price list, so you don't have to call to find out.

Two levels, priced by the square footage of your turf, never by the hour.

Essential Clean, from $199
Regular upkeep for people-only yards: debris removal, blowing, power brushing, a rinse, basic spot treatment and final grooming.

Premium Restoration, from $299
The deep clean for pet yards, odor, algae and tired, matted turf. It adds pet odor and antimicrobial treatment, algae and mold treatment, infill redistribution, an edge and seam check, and before and after photos.

Want it kept up all year? Memberships with four visits a year start at $89 a month.

Not sure how big your turf is? Text a couple of photos to 303-349-2368 and I'll help you work it out.

Prices as of September 2026. Over 5,000 sq ft is quoted.

#GrandStrand #ArtificialTurf #TurfCleaning
```

### Post 4 · Putting greens

Image: `post-4-putting-green.png`

```text
Is your backyard green rolling slower than it used to, or pulling putts off line?

On a sand-filled green, the ball rolls on the sand as much as on the fibers. Speed comes from a firm, even bed of sand, rolled flat. Over time:
• Pollen and leaves soften the surface
• Rain washes sand off the high side
• A green that never gets rolled goes bumpy

Slow is usually a dirty surface and thin sand. Bumpy is usually sand that has moved, or a surface that was never compacted. Both come back without new turf.

A putting green restoration means clearing and brushing the green, cleaning the cups and fringe, top-dressing with fresh kiln-dried green sand to an even depth, and rolling it true.

One honest exception: a green that holds water or has a real dip has a base problem, and sand won't fix it. I'll tell you if that's what you've got.

Most home greens need top-dressing once a year, twice under trees or with heavy use. I've built and looked after greens for 13 years. Call or text 303-349-2368.

#PuttingGreen #MyrtleBeach #GolfAtHome
```

### Post 5 · After-storm checklist

Image: `post-5-storm-checklist.png`

Tip: Seasonal. Post it in September or October.

```text
We're in the peak of hurricane season. If a storm leaves sand, salt or branches on your turf, here's the order to handle it. Save this one.

1. Clear branches and heavy debris first
2. Blow off the loose sand and leaves
3. Flush salt spray and blown-in sand down through the infill with fresh water: high volume, low pressure
4. Walk every seam and edge, because standing water can lift them
5. Re-level the infill

Timing matters most. Flushed within a few weeks, salt and sand are a cleaning job. Left through a dry fall, they turn into a crust, and some of the infill may need replacing.

Skip the pressure washer. It blows infill out in stripes and can force water under the seams. A garden hose on a shower setting does more good.

The good news: turf fibers are salt-tolerant, so salt water won't kill the grass itself.

Post-storm cleanups start at $199, anywhere from Shallotte to Burgess. Call or text 303-349-2368.

#HurricaneSeason #GrandStrand #ArtificialTurf
```

### Post 6 · Memberships

Image: `post-6-memberships.png`

```text
The Grand Strand has four turf seasons: pine pollen, oak leaf drop, a long summer of heavy use, and hurricane season. A membership keeps turf care on the calendar all year, so your yard doesn't slide back to smelly and matted between cleans.

Every plan includes four visits a year and priority scheduling, billed monthly.

Essential Care, $89/mo
Light upkeep: blow-off and grooming, a light rinse and basic odor treatment.

TIMELESS ELITE, $139/mo
A Premium Restoration every quarter: deep cleaning, antimicrobial and pet odor treatment, brushing, infill conditioning, an edge and seam check and minor spot treatment. Plus 10% off repairs and add-ons.

Pet Turf ELITE, $169/mo
Everything in TIMELESS ELITE, built for multi-dog and daily-potty yards. Ask me what it adds for your yard.

Ask Brian to confirm the cancellation terms before enrolling.

Not sure which plan fits? Call or text 303-349-2368 and tell me about your turf and your dogs.

#GrandStrand #ArtificialTurf #PetTurf
```
