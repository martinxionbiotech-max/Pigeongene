# Pillar + Cluster plan: “pigeon health problems”

GSC signal: query **pigeon health problems** → **7,046 impressions, 0 clicks**.
The site already ranks for the query somewhere, but no page is written to satisfy it, and no title matches it. This plan builds one pillar page for the query and a symptom-led cluster around it.

> **Update 2026-12-15 (GSC landing-page mapping):** the query is split across five URLs. `health.senopigeon.com/en/diseases/` receives 5,442 impressions, the main pillar `/en/pigeon-health-problems/` 1,270, health home 470, `/en/guides/symptoms/` 142 and `/en/guides/diagnostics/` 110. The health disease index is therefore retargeted to own the broad query; the main pillar is repositioned as the symptom-triage/long-tail page and links to the health index. See the health repository for the title/H1/content change.

---

## 1. What the GSC data is telling us

- 383 impressions with 0 clicks is not a “no demand” problem. The site is being shown, but the snippet does not earn the click.
- The likely causes are: (a) the query is served by an unrelated page (a pathogen page or the testing service), (b) the title/description does not promise an answer to “health problems”, and (c) there is no page that a fancier would recognise as a general health guide.
- The fix is a dedicated page whose **title, H1 and first screen match the query**, supported by cluster pages that answer the sub-questions (diarrhoea, sneezing, twisted neck, weight loss). Internal links then transfer relevance to the pillar.

Target query set:

| Query | Intent | Page |
|---|---|---|
| pigeon health problems | overview / triage | Pillar |
| common pigeon diseases | overview | Pillar |
| sick pigeon symptoms | symptom triage | Pillar |
| pigeon diarrhea causes | symptom | Cluster 1 |
| pigeon respiratory problems | symptom | Cluster 2 |
| pigeon vomiting / throwing up feed | symptom | Cluster 3 |
| pigeon twisted neck | symptom (urgent) | Cluster 4 |
| pigeon eye problems | symptom | Cluster 5 |
| pigeon canker | disease | Cluster 6 |
| pigeon pox | disease | Cluster 7 |
| pigeon salmonella | disease | Cluster 8 |
| pigeon feather loss | symptom | Cluster 9 |
| pigeon losing weight | symptom | Cluster 10 |

---

## 2. Pillar page (built)

- **URL**: `/en/pigeon-health-problems/`
- **Title**: Sick Pigeon Symptoms: Triage, Causes & When to Test
- **H1**: same as title
- **Length**: ~2,270 words, 15 H2 sections
- **Angle**: symptom → likely group → first move → test → limits. It is a triage and testing guide, not a disease encyclopedia.
- **Schema**: Article + FAQPage (8 Q&A, visible text matches) + BreadcrumbList + ItemList (12 pathogen pages)
- **Internal links out**: 12 pathogen pages, 6 health blog posts, testing service, sampling guide, PCR principles, references
- **Incoming links**: footer (EN), `/en/pathogen-testing/` hero, `/en/pathogens/` intro, all health-category blog posts (conditional block in the blog template) — 72 pages currently link to it.

Sections in the pillar:

1. Start with the sign, not the disease name (8-row triage table)
2. The infectious causes a panel can cover (12 pathogens, grouped)
3. Problems that are not infectious (feed, air, injury, age/reproduction)
4. What testing can and cannot tell you (positive ≠ diagnosis; negative ≠ healthy; sample site; pooling)
5. Which sample for which problem (5-row table)
6. Prevention (6 steps)
7. Red flags (vet first)
8. FAQ (8 questions)
9. References (8 PMIDs) + related reading + CTA to the 12-pathogen panel

---

## 3. Existing cluster inventory

These pages already exist and are now linked from the pillar. They should be treated as **supporting assets**, not rewritten into the pillar.

| Existing URL | Role in the cluster | Action |
|---|---|---|
| `/en/pathogens/<12 slugs>/` | pathogen reference pages | linked from pillar; keep as lab/reference layer |
| `/en/pathogen-testing/` | service page | linked; add pillar link (done) |
| `/en/sampling/` | how to collect | linked; keep as conversion support |
| `/en/blog/circovirus-immune/` | PiCV explainer | linked; add pillar link via template (done) |
| `/en/blog/adenovirus-testing/` | adenovirus explainer | linked; template link (done) |
| `/en/blog/pmv-virus-testing/` | PMV explainer | linked; template link (done) |
| `/en/blog/quarantine-checklist/` | prevention | linked; template link (done) |
| `/en/blog/virus-surveillance-plan/` | prevention | linked; keep |
| `/en/blog/sampling-guide/` | sampling | linked from pillar via sampling page |
| `/en/blog/qpcr-biosafety/` | testing limits | linked via PCR principles |
| `/en/references/` | evidence layer | linked from pillar references |

Gap: there is **no symptom-led page** for diarrhoea, respiratory signs, vomiting, twisted neck, eye problems, feather loss, weight loss, canker, pox or salmonella. These are the queries a fancier actually types before they know a pathogen name.

---

## 4. New cluster briefs (write in this order)

Each brief: 1,200–1,800 words, symptom-first, one H1, 5–8 H2s, a “what testing can/cannot tell you” block, references from the existing verified PMID pool, and a link up to the pillar in the first 200 words.

### Cluster 1 — Pigeon diarrhoea: causes, colour and when to test
- URL: `/en/blog/pigeon-diarrhea-causes/`
- Primary: pigeon diarrhea causes; secondary: pigeon watery droppings, pigeon green droppings
- H2s: What the colour tells you (and what it does not); Infectious causes (adenovirus, rotavirus, salmonella, PMV); Non-infectious causes (feed change, water, stress); Which sample; When to call a vet; FAQ
- Links: pillar, adenovirus, rotavirus, salmonella, sampling

### Cluster 2 — Pigeon respiratory problems: sneezing, discharge and swollen eyes
- URL: `/en/blog/pigeon-respiratory-problems/`
- Primary: pigeon respiratory disease; secondary: pigeon sneezing, pigeon nasal discharge
- H2s: Upper vs lower signs; The four look-alikes (herpes, mycoplasma, chlamydia, PMV); Air quality as a cause; Swab choice; Chronic cases; FAQ
- Links: pillar, PHV, mycoplasma, chlamydia, PMV

### Cluster 3 — Pigeon vomiting and throwing up feed
- URL: `/en/blog/pigeon-vomiting/`
- Primary: pigeon vomiting; secondary: pigeon throwing up seed, pigeon crop problems
- H2s: Vomiting vs regurgitation; Post-basketing adenovirus pattern; PMV and salmonella; Crop and oral causes; Sample and isolation; FAQ
- Links: pillar, adenovirus, PMV, canker, crop/sampling

### Cluster 4 — Pigeon twisted neck and neurological signs
- URL: `/en/blog/pigeon-twisted-neck/`
- Primary: pigeon twisted neck; secondary: pigeon neurological symptoms, pigeon circling
- H2s: What “twisted neck” means clinically; PMV/NDV first; Salmonella and ear/eye causes; Poisoning; Notifiable disease rules; FAQ
- Links: pillar, PMV, salmonella, testing service
- Note: urgent-intent page; vet referral above the fold.

### Cluster 5 — Pigeon eye problems: conjunctivitis, swelling and discharge
- URL: `/en/blog/pigeon-eye-problems/`
- Primary: pigeon eye infection; secondary: pigeon conjunctivitis, pigeon swollen eye
- H2s: One eye vs both; Herpesvirus and chlamydia; Mycoplasma; Injury and foreign bodies; Sample; FAQ
- Links: pillar, PHV, chlamydia, mycoplasma

### Cluster 6 — Pigeon canker (trichomoniasis): symptoms and testing
- URL: `/en/blog/pigeon-canker/`
- Primary: pigeon canker; secondary: trichomoniasis in pigeons, yellow plaques in throat
- H2s: What canker looks like; Canker vs pox vs candida; Water-bowl transmission; Carriers; Testing; FAQ
- Links: pillar, trichomonas page, pox, candida

### Cluster 7 — Pigeon pox: skin and throat forms
- URL: `/en/blog/pigeon-pox/`
- Primary: pigeon pox; secondary: pigeonpox lesions, diphtheritic pox
- H2s: Cutaneous vs diphtheritic; Mosquito and contact spread; Vaccination context; Lesion sampling; FAQ
- Links: pillar, poxvirus page, canker, candida

### Cluster 8 — Salmonella in pigeons: carriers and zoonotic risk
- URL: `/en/blog/pigeon-salmonella/`
- Primary: pigeon salmonella; secondary: salmonella in racing pigeons, pigeon joint swelling
- H2s: Digestive and joint forms; Carriers; Zoonotic precautions; Sample; Repeat testing; FAQ
- Links: pillar, salmonella page, diarrhoea cluster, quarantine

### Cluster 9 — Pigeon feather loss and feather problems
- URL: `/en/blog/pigeon-feather-loss/`
- Primary: pigeon feather loss; secondary: pigeon feather problems, poor feathering
- H2s: Normal moult vs abnormal loss; Ectoparasites; Pox and circovirus; Nutrition; When to test; FAQ
- Links: pillar, pox, circovirus, feather sampling

### Cluster 10 — Pigeon weight loss despite eating
- URL: `/en/blog/pigeon-weight-loss/`
- Primary: pigeon losing weight; secondary: pigeon weight loss causes
- H2s: Weigh, don't guess; Circovirus; Salmonella and canker; Worms and coccidia; Chronic respiratory disease; Testing plan; FAQ
- Links: pillar, circovirus, salmonella, canker, testing service

Optional later: “pigeon health checklist by season”, “health problems in young pigeons”, “pigeon health problems after racing”.

---

## 5. Internal linking rules

1. **Pillar → cluster**: exact-match anchor in the symptom table and in the relevant H2 section. Already done for the 12 pathogen pages; add each new cluster as it ships.
2. **Cluster → pillar**: one link in the first 200 words (“This is one of the common pigeon health problems covered in the full guide”) and one at the end.
3. **Cluster ↔ cluster**: only when medically useful, never a footer link farm:
   - adenovirus ↔ rotavirus ↔ salmonella (diarrhoea)
   - pox ↔ canker ↔ candida (oral plaques)
   - PMV ↔ twisted neck ↔ respiratory
   - circovirus ↔ weight loss ↔ salmonella
4. **Anchor text**: use the symptom phrase, not “click here”. English anchors, no exact-match stuffing.
5. **No orphan**: every new cluster needs ≥3 incoming links (pillar + 2 siblings or blog index).

---

## 6. Publishing cadence

| Week | Publish | Why |
|---|---|---|
| 1 | Diarrhoea, respiratory | highest-volume symptom queries; strongest existing pathogen pages to support them |
| 2 | Vomiting, twisted neck | urgent intent; twisted neck page should rank for a high-concern query |
| 3 | Eye problems, canker | oral/ocular cluster; canker has strong commercial intent |
| 4 | Pox, salmonella | disease-name queries with zoonotic angle |
| 5 | Feather loss, weight loss | long-tail, lower competition |
| 6 | Review internal links, add FAQ blocks from GSC queries | consolidate |

Each article: 1,200–1,800 words, 1 H1, 5–8 H2s, 3–5 references (verified PMIDs only), visible FAQ, Article + FAQPage schema, reviewer line, title ≤60 display columns.

---

## 7. Measurement

- **Pillar**: GSC query “pigeon health problems” — impressions, clicks, average position; target CTR ≥3% within 8 weeks of indexing.
- **Clusters**: each cluster’s primary query should enter the top 20 within 6–8 weeks; track impressions per URL in GSC.
- **Internal links**: GSC “internal links” report — pillar should accumulate ≥20 referring pages (currently 72).
- **Assisted conversions**: contact/sampling page sessions from pillar and cluster pages (GA4 or server logs).
- **Content quality guard**: no page may claim diagnosis, treatment dose, prevalence or sensitivity figures that are not sourced.

---

## 8. Guardrails

- The pillar and clusters are **triage and testing guides**, not veterinary advice. Every page carries the reviewer line and a vet-referral block.
- Do not invent prevalence, mortality or sensitivity numbers. Use the verified reference pool (`src/data/pathogenRefs.ts`, `blogRefs.ts`).
- Keep the symptom→test→limits structure; do not turn cluster pages into duplicate pathogen pages. The pathogen page owns the organism; the cluster owns the symptom.
- Chinese counterparts are optional for this cluster: the GSC signal is English. If added later, translate rather than auto-generate, and pair hreflang.
