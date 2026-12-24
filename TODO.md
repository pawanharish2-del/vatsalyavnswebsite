# Vatsalya Website Revamp — TODO & Confirmation Log

Everything marked `[CONFIRM: ...]` or `[REVIEW BY DOCTOR]` must be verified by hospital management / clinicians before launch.

## `[CONFIRM]` — Facts & Contact Details
- [ ] **[CONFIRM: WhatsApp number]** — Needed for the sticky mobile bottom bar WhatsApp link (`https://wa.me/...`) and Contact page.
- [ ] **[CONFIRM: Address spelling against Google Business Profile]** — Live site writes `Ordely Bazar` and `Near Mahavir Mandir Crossing`; prompt specifies `Mahavir Mandir Crossing, Orderly Bazar, Varanasi, Uttar Pradesh 221102`. Confirm exact GBP formatting and pin coordinates (`25.353774, 82.981193` taken from existing Google Maps embed).
- [ ] **[CONFIRM: Official social media links]** — Old site had unlinked icons for Facebook, Twitter, YouTube, LinkedIn, Instagram (no URLs). Provide real profile URLs or leave omitted.
- [ ] **[CONFIRM: Current bed counts]** — Live site/prompt lists `24 NICU`, `14 PICU`, `6 emergency room`. Verify these match current capacity.
- [ ] **[CONFIRM: Saturday Super Speciality OPD list]** — Prompt lists cardiology, paediatrics, neurosciences, obstetrics and gynaecology, oncology, orthopaedics. Old page also mentioned cardiac surgery, neurosurgery, medical oncology, surgical oncology. Confirm current visiting specialties and timings.
- [ ] **[CONFIRM: Paediatricians' qualifications & subspecialties]** — Add verified degrees (e.g., MBBS, MD, DCH, fellowships) and exact designations for:
  - Dr. Rajendra Pathak (building signage shows MD; confirm exact degree wording & fellowship/role)
  - Dr. Chhaya Pathak (building signage shows MD; confirm exact degree wording & role)
  - Dr. Divyank Pathak (old site listed intensivist, neonatologist, pulmonologist, bronchoscopist, allergy specialist — confirm exact verified degrees & phrasing)
- [ ] **[CONFIRM: Dr. Manisha Pathak full bio]** — Prompt confirms `BDS and MDS from KGMU Lucknow; periodontist, implantologist, aesthetic dentistry`. Old site also mentioned gold medalist, ICD 2012 award, 2 yrs AIIMS Delhi senior residency, and Orthodontics/braces (inconsistently on `/dental_doctors/`). Confirm exact claims to keep.
- [ ] **[CONFIRM: Dedicated dental clinic timings]** — Confirm whether Vatsalya Dental Care shares hospital OPD hours or operates on separate timings.
- [ ] **[CONFIRM: Pathology test list]** — Old `/pathology/` page had copied orthopaedics text (cerebral palsy, scoliosis, etc.). Provide the real list of blood/diagnostic tests offered in-house.
- [ ] **[CONFIRM: Testimonials]** — Verify whether the 3 quotes from the old site (Mr. Anup Singh, Mr. Abhijeet Verma, Mr. Abhinav Sharma) and the 3 dental quotes (Mr. Shubham Verma, Mr. A.K. Singh, Miss. Sneha Pandey) are real and have patient/parent permission for publication.
- [ ] **[CONFIRM: IPD room types & insurance/TPA]** — Provide room categories and any empanelled insurance/TPA/cashless panels if applicable.
- [ ] **[CONFIRM: PICU & NICU advanced procedures]** — Confirm bedside dialysis, bedside X-ray/ultrasound/Doppler, invasive ICP monitoring, kangaroo care/breastfeeding protocols mentioned on the old site before republishing.
- [ ] **[CONFIRM: Video consultation & behaviour counsellor]** — Confirm whether video consultation is currently active and who leads Behaviour Counseling (plus schedule).
- [ ] **[CONFIRM: Vaccine list / adult & travel vaccines]** — Provide the confirmed immunization schedule/chart and whether adult/travel vaccines are offered.
- [ ] **[CONFIRM: Hosting supports PHP]** — Current HTTP response headers from `vatsalyavns.co.in` show `x-powered-by: PHP/8.2.37` on Hostinger/LiteSpeed, so both `.htaccess` 301 redirects and `mail-handler.php` should work. Test live delivery to `hospitalvatsalyachildren@gmail.com` (configure SMTP if `mail()` is restricted).
- [ ] **[CONFIRM: Dental gallery photos & rights]** — Confirm which photos from the live `/dental_gallery/` belong to Vatsalya Dental Care vs stock imagery (note: old `Wellbabyclinic.jpg` had a `Jd` watermark and has been excluded).
- [ ] **[CONFIRM: Privacy Policy legal review]** — Review `/privacy-policy/` with hospital management before launch.
- [ ] **[CONFIRM: Mascot name ("Pip")]** — Baby elephant doctor mascot currently uses placeholder name `Pip`. Confirm or replace with the hospital's preferred name before launch.

## `[REVIEW BY DOCTOR]` — Clinical & Service Copy (All Built Pages)
*(Sign off on clinical wording, red-flag "When to come" signs, and FAQs on every page below before launch.)*
- [ ] `/` — Homepage (critical care blurbs, well baby follow-up schedule, FAQs)
- [ ] `/opd/`, `/ipd/`, `/ccd/`, `/nicu/`, `/picu/`, `/postoperative_care/`
- [ ] `/24consultation/`, `/24pediatric/`, `/immunization/`, `/vaccination/`
- [ ] `/well_baby_clinic/`, `/general_pediatrics/`, `/pediatric_emergency/`, `/emergency/`
- [ ] `/neonatology/`, `/behavior_counseling/`, `/super-specialty-opd/`, `/pathology/`, `/pharmacy/`
- [ ] `/dentistry/`, `/dental/`, `/dental_about/`, `/dental_services/`, `/dental_doctors/`

## Technical Cleanup Verified From Live Crawl
- [x] Removed `Contact@happyaddons.com` (found on dental pages)
- [x] Removed `http://localhost:10004/` links (found on dental pages)
- [x] Removed `Rajagiri` reference (found in old `/ccd/`)
- [x] Removed `Lotus` reference (found in old `/nicu/`)
- [x] Removed commented `psychiatrist` nav links (found across all old pages)
- [x] Fixed `"Indoor Patent Department"` → `"Inpatient Department"`
- [x] Removed animated `0` counters
- [x] Excluded watermarked Justdial (`Jd`) image (`2023_09_Wellbabyclinic.jpg`)
- [x] Removed empty `#` social links
- [x] Updated footer year dynamically with `2026` static fallback
