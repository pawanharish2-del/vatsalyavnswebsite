# Phase 1 Review: Sitemap, Design Tokens & Homepage

**Canonical URL convention:** Always use **trailing slashes** (`https://vatsalyavns.co.in/opd/`) consistently in internal links, `<link rel="canonical">`, JSON-LD, and `sitemap.xml` — matching the live WordPress site's URL structure to preserve existing rankings.

---

## 1. Sitemap & URL Plan

### Core & Hospital Pages (Kept URLs)
| URL | Purpose | Template |
|---|---|---|
| `/` | Homepage (10 ordered sections — **built for Phase 1 review**) | Custom Home |
| `/opd/` | Outpatient Department (OPD) | Service |
| `/ipd/` | Inpatient Department (IPD — fixed from "Indoor Patent Department") | Service |
| `/ccd/` | Critical Care Department (removes old "Rajagiri" copy) | Service (Calm) |
| `/nicu/` | Neonatal Intensive Care Unit (24 beds `[CONFIRM]`, removes "Lotus") | Service (Calm) |
| `/picu/` | Pediatric Intensive Care Unit (14 beds `[CONFIRM]`) | Service (Calm) |
| `/postoperative_care/` | Postoperative Care | Service (Calm) |
| `/24consultation/` | 24x7 Pediatric Consultation | Service |
| `/24pediatric/` | 24x7 Paediatrician in Hospital | Service |
| `/immunization/` | Immunization Clinic | Service |
| `/vaccination/` | Vaccination Center *(kept; `/vaccination_center/` 301s here)* | Service |
| `/pharmacy/` | 24-Hour Pharmacy | Service |
| `/dentistry/` | Dentistry (Hospital Overview linking to `/dental/`) | Service |
| `/behavior_counseling/` | Behaviour Counseling | Service |
| `/well_baby_clinic/` | Well Baby Clinic (with follow-up timeline) | Service |
| `/general_pediatrics/` | General Pediatrics | Service |
| `/pediatric_emergency/` | Pediatric Emergency | Service (Calm) |
| `/emergency/` | 24x7 Emergency (6 beds `[CONFIRM]`; `/Emergency/` 301s here) | Service (Calm) |
| `/neonatology/` | Neonatology | Service |
| `/facilities/` | Hospital Facilities | Facilities |
| `/super-specialty-opd/` | Saturday Super Speciality OPD `[CONFIRM list]` | Service |
| `/pathology/` | Pathology & 24-Hr Lab `[CONFIRM test list]` (removes copied ortho text) | Service |
| `/departments/` | Departments Directory | Hub |
| `/appointment/` | Appointment Request Form (`mail-handler.php`) | Form |

### Vatsalya Dental Care Section (Kept URLs)
| URL | Purpose |
|---|---|
| `/dental/` | Dental Landing Page (`Dentist` JSON-LD) |
| `/dental_about/` | About Vatsalya Dental Care |
| `/dental_services/` | Dental Services & Digital X-Ray |
| `/dental_doctors/` | Dr. Manisha Pathak Profile |
| `/dental_gallery/` | Clinic Gallery |
| `/dental_contact/` | Dental Contact & Directions |
| `/dental-appointment/` | Dental Appointment Request Form |

### New Pages to Add
| URL | Purpose |
|---|---|
| `/about/` | About Vatsalya Superspeciality Children Hospital |
| `/doctors/` | All Doctors Directory (`Physician` + `Dentist` JSON-LD) |
| `/contact/` | Contact, Hours, Map & WhatsApp placeholder |
| `/privacy-policy/` | Privacy Policy (linked from form consent checkbox) |
| `/404.html` | Helpful 404 Page (`ErrorDocument 404 /404.html`) |

### 301 Redirects (`.htaccess`)
- `/vaccination_center` and `/vaccination_center/` → `301 /vaccination/`
- `/Emergency` and `/Emergency/` → `301 /emergency/`
- Trailing-slash enforcement for clean canonical URLs (excluding files & assets)

---

## 2. Design Tokens (`assets/css/styles.css`)

| Token | Value | Role |
|---|---|---|
| `--color-bg` | `#FFFFFF` | Primary crisp white surface |
| `--color-bg-soft` | `#F2F7FD` | Very light blue alternating section background |
| `--color-bg-blue` | `#E6F1FC` | Highlight tint (Well Baby, badges) |
| `--color-calm-bg` / `--color-calm-navy` | `#F4F7FA` / `#122E4D` | Calmer emergency & critical care surfaces |
| `--color-text` / `--color-text-muted` | `#102A43` / `#3A5470` | Deep navy primary text & AA-safe slate secondary |
| `--color-primary` / `--color-primary-dark` | `#0B63B8` / `#084B8C` | Medical blue primary CTAs & links (5.8:1+ contrast w/ white) |
| `--color-logo-rose` / `--color-logo-rose-text` | `#D81274` / `#AD0E5C` | Extracted from existing logo cross (`#E5097F`) |
| `--color-logo-plum` | `#7A206E` | Extracted from existing mother-child emblem (`#A82682`) |
| `--color-coral` / `--color-coral-soft` | `#E8655A` / `#FFF1EF` | Friendly pediatric accent (sparingly) |
| `--color-sun` / `--color-sun-soft` / `--color-sun-text` | `#F4C44E` / `#FFF9E6` / `#7A5400` | Sunny yellow accent + AA-safe confirm pill |
| `--color-mint` / `--color-mint-soft` / `--color-mint-text` | `#1F9D82` / `#E9F8F4` / `#0F6A56` | Soft mint accent (sparingly) |
| `--color-emergency` / `--color-emergency-soft` | `#B42318` / `#FEF2F1` | High-contrast urgent emergency indicators |
| `--font-heading` | `Nunito` (600, 700, 800) | Friendly rounded headings |
| `--font-body` | `Inter` (400, 500, 600, 700) | Readable 16px+ body copy |
| `--radius-md` / `--radius-lg` / `--radius-xl` | `16px` / `22px` / `28px` | Rounded child-friendly cards |
| `--container-max` | `1200px` | Responsive container width |
