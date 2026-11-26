# Knowledge — Quote Creation Flow

**Mapped:** 2026-08-29 (base flow), extended 2026-10-03 (entry-point gotcha), Staging
(v2staging), the shared dealer account from the `env` source ("Test QA staging"). Extended 2026-11-01 (Dev,
v2dev, AP-2477) — see *On Dev (v2dev)* below. Unless a section says otherwise, the facts
here are **staging** facts.

Base URL and credentials: [execute.env.md](../base-test/execute.env.md). Vehicles and
dynamic data: [test-centralized.md](../base-test/test-centralized.md).

---

## Routes

**On staging (as of 2026-10-12).** On dev the "Create a quote" entry goes to the
vehicle-first form instead — see *On Dev (v2dev)* below.

```
/quotes  ──"Create a quote"──▶  /quote/new/client  ──Save──▶  /quote/{id}/details
                                                                     │
                    ┌────────────────────────────────────────────────┤
                    ▼                    ▼                ▼          ▼
          /quote/{id}/vehicle   /quote/{id}/warranty/edit  /quote/{id}/financing  /quote/{id}/sales
```

On staging (as of 2026-10-12), `/quote` redirects to `/quote/new/client` — on dev it
redirects to `/quote/new/edit-vehicle` (see *On Dev (v2dev)* below). Saving the client form creates the quote and
**redirects straight to `/quote/{id}/details`** — you never choose an ID yourself.

This is also the route to the **Quote Details** page, which is where the
compliance-documents send button lives (see [compliance-documents.md](compliance-documents.md))
alongside the Insurance Quick Quote page.

---

## ⚠ Two entry points — one of them crashes the quote it creates (found 2026-10-03)

There are **two ways** to reach `/quote/new/client`, and they are not equivalent:

| Entry point | Vehicle attached? | Result |
|---|---|---|
| `/quote/new/client` (typed directly, or via `/quote`, or via the `/quotes` "Create a quote" header action) | **No** | Client saves fine ("Client saved" flash), but the redirect to `/quote/{id}/details` **returns HTTP 500** — a generic French error page ("l'application éprouve des difficultés techniques"), no stack trace exposed in the browser. Reproduced 2/2 (quotes 6308, 6309, 2026-10-03). |
| `/vehicle/{vehicleId}/details` → **"Create quote"** header action → `/quote/new/client?fromVehicleId={vehicleId}` | **Yes** — confirmed by a "Vehicle" card in the page's right sidebar during client entry | Saves fine and `/quote/{id}/details` loads normally (HTTP 200). Confirmed working (quote 6310, 2026-10-03). |

**Always use the `fromVehicleId` entry point** (via a vehicle's own Details page, as
[test-centralized.md](../base-test/test-centralized.md) already recommends for vehicle 915) —
never `/quote/new/client` bare. This also means **the older claim below that "the send
button appears on a brand-new quote with no vehicle" needs re-verification** — it may have
been tested via a different path (e.g. a quote that later had its vehicle step skipped,
rather than one that never had a vehicle at any point via this crashing entry point).
Flagging rather than silently correcting; not re-tested as part of this pass.

---

## `/quotes` — quote list

Heading "Quotes". Tabs **Active** / **Archived**. Columns: Client, Vehicle, Program,
Date Created. Header action "Create a quote" → `/quote`.

**Rows are not links.** They carry no `href` and a programmatic `row.click()` does nothing,
so a quote cannot be opened from this list under automation. Reach a quote by its
`/quote/{id}/details` URL instead.

**Reading quote ids from the list (verified 2026-10-12):** each row cell is
`<td class="clickable-row" data-action="clickable" data-href="/quote/{id}/details">`, so the
id is in `data-href` even though it is never displayed. The list is newest-first (10 rows per
page, `?page=N`) and shows **no quote name** column — only Client, Vehicle, Program, Date
Created. Newest quote for dealer 1380 on 2026-10-12: **6431** (Oct 6, 2026).

---

### On Dev (v2dev) — `/quotes` after AP-2494: Contracts column and keyword search, mapped 2026-11-02 (AP-2494 s4)

Dev facts only; staging not re-checked (the staging facts above date from 2026-10-12).

- **Columns** (both tabs): Vehicle · Client · Contracts · Date Created — "Contracts" replaced "Program".
  French (`?_locale=fr`): heading "Cotations", tabs **"Créé"** (`/quotes`) and **"Archivée"**
  (`/quotes/archived`), headers Véhicule · Client · **Contrats** · Date de création. The page's
  `html lang` stays "en" in both languages — judge the language by the visible labels.
- **Contracts cell:** a `<ul>` with one `<li>` per contract, plain text, no link: warranty
  contract number (`26df1-844`), Chubb creditor number (`AVP000170`), Permaplate number
  (`PNA-0000000019`), roadside AutoShield id (`2697`, `2698`), and for some quotes the sale
  contract number (archived 6040 "11111", 6041 "ContractNumber_12345"). A quote with no contract
  has an empty cell (whitespace only, no `<ul>`). A product saved without a contract adds nothing.
  **A sale saved on 2026-11-02 (quote 6480, `AP2494-S-957`) did not appear** — AP2494_010 FAIL.
- **Quote name:** a quote named on the vehicle-first form shows its name in capitals above the
  vehicle in the Vehicle cell (e.g. "ZEPHYRINE AP2494 959 Ford Focus 2008 VIN: …"); Client shows "-".
- **Search:** the dark magnifier button `a.btn-dark[data-target="#searchForm"]` beside "Create a
  quote" opens a modal: label "Quote name, client name, client email or VIN", input
  `#quote_search_keyword` (`quote_search[keyword]`), button `#quote_search_save` "Search" (Enter also
  submits). GET to the **current tab's** route: `/quotes?quote_search[keyword]=…` or
  `/quotes/archived?quote_search[keyword]=…` — the search covers only that tab. Matches are partial
  and case-insensitive on quote name, client first/last name, email and VIN; reversed "last first"
  also matches. `%` and `_` are literal. Empty result: "No entities found". No clear control — submit
  an empty box. Page links keep the keyword (`&page=N`); the tab links drop it. The top-bar
  "Search" box (`#global-search-input`) is a separate global search.
- **Roadside contract generation is broken on Dev (2026-11-02):** `/quote/{id}/road-side-protection-create-contract`
  returns HTTP 500 (French technical-error page) for new quotes 6479 and 6480 on vehicle 915; from the
  row's ⋯ menu the modal stays on "Loading...". The Roadside page warns "There's already a contract
  created for the same VIN. Contract #2697, 2698".
- **GAP contracts on Dev:** `/gap-insurance-contracts` (heading "Gap insurance contracts") is empty —
  "No entities found" (2026-11-02).
  - **Dev refresh (2026-11-03, AP-2504):** no longer empty — GAP contract **AVPG000064** (quote 6564, client
    Contract Owner2504-007) is listed, made by AP2504_007. The line above is kept as the 2026-11-02 record.
- **Sales contract on Dev:** "Create sale" is an enabled button once a financing exists; `/quote/{id}/sales`
  (heading "Sales contract") requires contractNumber, salesRepName, deliveredAt, signedAt (typed
  `yyyy-mm-dd` accepted); Save stays on the page with "Contract saved" and an "Open PDF in new tab"
  link `/quote/{id}/sales/pdf`. No separate generate/finalize step **on the sales page, nor on the
  details page of a quote without a warranty** (quote 6480, 2026-11-02). Do not generalise this to
  quotes that carry a warranty: the automation page objects (`QuoteDetailPage.btnFinalizeSale`,
  `WarrantyDetailsPage.lnkFinalizeSale`) show a finalize action there, not re-checked on Dev. Details
  then shows "Sale #{number} · Sales rep: …".
  - Dev, 2026-11-02 (AP-2494): archived quotes 6040 (sale "11111", warranty APOP01-671, Pending
    approval) and 6041 (sale "ContractNumber_12345", warranty APOP01-663, Cancelled) both carry a
    generated warranty contract, and the `/quotes` Contracts cell lists their sale number next to the
    warranty. Active quote 6480 (sale "AP2494-S-957", no warranty) does not list its sale number.
    Whether a sale number needs a warranty or archiving to appear is an open question (AP-2494 Q-003).
- **Financing on Dev** opens in a modal from "Add a financing" on the details page; after save the page
  also shows a "No applicant" notice (co-applicant section) — not an error.
- **Warranty contract list `/warranty` on Dev** ("Warranties"): columns Client · Dealer · Vehicle ·
  Program (contract number + term) · Invoices · Components · Start Date · Created on; each row links
  to `/warranty/{id}`.
- Records made by AP-2494 on Dev: quotes 6479–6483 (clients `client.stage.956`–`958`, `960`), Chubb
  creditor contract **AVP000170** on quote 6480, sale `AP2494-S-957` on 6480, named quote 6482.

---

## Vehicle-first new-quote form (AP-2477) — not on staging as of 2026-10-12

AP-2477 (and the automation page object `playwright-automation/src/pages/dealerPortal/DealerNewQuotePage.ts`)
describe a vehicle-first flow: `/quotes` → "Create a quote" → **`/quote/new/edit-vehicle`**
("Créer une cotation": Quote name, NIV + "Décoder", Marque, Modèle, Année; Sauvegarder →
`/quote/{id}/details`). **On v2staging on 2026-10-12 this does not exist:**

- "Create a quote" (`href="/quote"`) still redirects to the client-first form `/quote/new/client`.
- `/quote/new/edit-vehicle` returns **HTTP 404** ("Désolé, la page recherchée est introuvable"),
  2 of 2 tries.
- The quote vehicle step `/quote/{id}/vehicle` still shows "Véhicule", "Date de livraison",
  "Prix" in the French UI.

Until AP-2477 is deployed, the automation suite's new-quote tests will fail on staging. Once
it lands, re-map this section (form fields, hidden decoded inputs, vehicle type menu, routes
of the quote's vehicle details/edit page) from the live page.

### On Dev (v2dev) — mapped 2026-11-01 (AP-2477 s4)

AP-2477 **is deployed on v2dev**. What the live page does there (English UI):

- `/quotes` → "Create a quote" (`href="/quote"`) → `/quote` **302** → `/quote/new/edit-vehicle`,
  heading "Create a quote", type button "Passenger" at the top right (menu of 23 types, each
  `/quote/new/edit-vehicle/{TYPE}`, e.g. `/quote/new/edit-vehicle/RV_CLASS_A`).
- Fields: Quote name `#quote_vehicle_quote_name`, VIN `#quote_vehicle_VIN` (class `vinlookup`
  and a "Décoder" button only for car types), Brand `#vehicle_make`, Model `#vehicle_model`,
  Year `#vehicle_year`, then "Save". Form prefix `quote_vehicle[...]`; hidden inputs
  `transmission` = automatic and `engineSizeUnit` = l. Brand and Model are Bootstrap-select
  widgets; choosing a Brand re-posts the form by AJAX (`POST /quote/new/edit-vehicle` → 200)
  to load the Model list — wait about a second before choosing a Model.
- Save → `POST /quote/new/edit-vehicle` → 302 → `/quote/{id}/details` with "Vehicle saved". A
  missing Brand, Model or Year comes back 200 with "This value should not be blank." under the
  field (server-side; the browser's `required` check does not stop the post).
- The quote's vehicle: details `/vehicle/{vehicleId}/details`, full edit form
  `/vehicle/{vehicleId}/edit`. Warranty: the "+" next to "Extended warranty" opens
  `/quote/{id}/warranty/edit` in a modal; for a vehicle with no kilometres it first asks for
  Kilometers and Fuel type ("There are no eligible program for the vehicle").
- **"Décoder" saves the quote** on dev (AP2477_007 FAIL, 2026-11-01, filed as AP-2507): it posts
  the whole `quote_vehicle` form plus `quote_vehicle[novalidate]=true` by AJAX, and the server
  redirects to `/quote/{id}/details`. The one click made on 2026-11-01 (AP2477_007) saved quote
  6437; it was not retried. Treat every click as creating a quote, and do not click it outside a
  test that needs it.
- Only `transmission` and `engineSizeUnit` are rendered as hidden inputs; fuel type, cylinders,
  engine size and turbo are not on the page (checked read-only, 2026-11-01).
- **Vehicle inventory on dev:** the list is `/vehicle/inventory` ("Vehicle Inventory");
  `/vehicle` returns **HTTP 404**. Its add menu opens the full add form
  `/vehicle/new/edit/{TYPE}` (e.g. `/vehicle/new/edit/PASSENGER`, heading "Add a vehicle"),
  which still requires Vehicle Price and Kilometers (AP2477_011).
- **A quote vehicle appears in Vehicle Inventory:** vehicle 1067, saved through this form by
  the AP2477_007 decode, shows at the top of the dealer's Vehicle Inventory list.
- The `/vehicle/{id}/details` → "Create quote" action still opens the old client form
  `/quote/new/client?fromVehicleId={id}`. The staging HTTP 500 on the bare `/quote` entry
  (above) was not seen on dev: quotes 6438–6440 saved and opened normally.

- **Dev, 2026-11-07 (AP-2477 re-test after AP-2507 fix; AP-2533 "Update quote form UI" in QC) —
  supersedes the "Décoder saves the quote" and "type button at the top right" bullets above for
  the current Dev build:**
  - The vehicle type is now a labelled select **"Vehicle type"** (`#vehicle_type_switch`, no
    `name`, not submitted) at the **top of the form card, above Quote name**. Choosing a type
    still navigates to `/quote/new/edit-vehicle/{TYPE}` (same 23 types).
  - **"Décoder" no longer saves.** It posts by AJAX (`POST /quote/new/edit-vehicle` → 200, body
    = quote name, VIN, token, `quote_vehicle[novalidate]=true`) and re-renders the form in place,
    pre-filled (VIN `1FAHP35NX8W239204` → Ford / Focus / 2008). A Quote name typed before the
    decode is kept. Clicking "Décoder" is safe again — no quote is created until Save.
  - After a decode the form carries hidden `transmission`, `cylinders`, `engineSize`,
    `engineSizeUnit`, `fuelType` and `id`. For `1FAHP35NX8W239204` they were automatic / 4 / 2 /
    **kW** / GASOLINE / **863** (863 = an existing inventory vehicle with that VIN). Saving still
    created a new vehicle (1146, 1147) and left 863 unchanged; the saved vehicle stored engine
    size unit **Litre**, not kW (AP2477_008 FAIL, 2026-11-07, filed as **AP-2552**, Medium). No
    turbo / 4x4 / AWD hidden input.
  - The quotes list `/quotes` shows the quote name in the **Vehicle** column (with "-" under
    Client; corrected 2026-11-07, R3 F-3) and opens rows through
    `td[data-href="/quote/{id}/details"]` cells, not links.
  - A freshly saved quote's details page can show a blue alert "No entities found" under
    "Vehicle saved" (not an error page).
  - **Dev, 2026-11-07 (AP-2507 s4) — how to check the decoder fix without clicking.** The
    decoder code is bundled in `/build/app.18b4959e.js` (no separate `vinlookup.js`; loaded with
    `/build/runtime.0c796a0d.js`). The fixed build builds the key from the form id —
    `o.push({name:i+"[novalidate]",value:!0})` after serialising `#{i}_VIN`, `#{i}_quote_name`,
    `#{i}__token` — so searching that bundle for `novalidate` tells a fixed build from the old
    hardcoded `vehicle[novalidate]` one. The bundle hash changes with each deploy. Re-confirmed:
    decode → 200, no quote saved; Save after decode created quotes 6600 / 6601 with new vehicles
    1155 / 1156 (863 again not reused).
  - **Dev, 2026-11-07 (AP-2533 s4, build `app.18b4959e.js`) — the updated "Create a quote" form.**
    "Vehicle type" `select#vehicle_type_switch` (no `name`, Bootstrap-select, label `for` it) is
    the first field of form `quote_vehicle` (`#vehiclesEditForm`), 80 px above Quote name; the old
    top-right type button is gone. Default type Passenger; 23 types in this order: 3 wheels,
    5TH WHEEL, ATV / UTV, Boat, Camion Lourd, eBike, Heavy Duty, LEISURE (`TEST_THIS`), Motorcycle,
    Passenger, PWC, RV CLASS A, RV CLASS B, RV CLASS B +, RV CLASS C, Scooter, Snowmobile, TENT
    CAMPER, test type ken, TOY HAULER, Tractor / construction, TRAVEL TRAILER, TRUCK CAMPER.
    Choosing a type is a full page load to `/quote/new/edit-vehicle/{VALUE}` and **clears a typed
    Quote name**. "Décoder" shows on Passenger and ATV / UTV, not on 3 wheels, 5TH WHEEL or RV
    CLASS A (others not checked). Hidden `quote_vehicle[id]` is present (empty) before any decode.
    Decoding the Tesla VIN `5YJ3E1EA0LF734293` adds hidden `fuelType` = BEV (no cylinders /
    engineSize) and overwrites hand-chosen Brand/Model/Year; on the ATV / UTV form it sets Year
    2020 but leaves Brand/Model on "Choose" with "This value is not valid." / "Choose a valid
    model". An undecodable (`ABC123`) or empty VIN still posts the decoder (200) and shows no
    message. In French (`?_locale=fr`) the labels are "Type de véhicule", **"Quote name"
    (untranslated)**, "NIV", "Marque", "Modèle", "Année"; heading "Créer une cotation". Save with
    Brand/Model/Year empty → "This value should not be blank." under each. Quote 6602 / vehicle
    1157 (Tesla) were made by AP2533_004; afterwards a Tesla decode returns hidden id 1157.

- **Warranty → contract on dev (AP-2374 s4, 2026-11-01).** The program list is filled only in
  the **modal** opened by the "+" next to "Extended warranty" on `/quote/{id}/details`; opening
  `/quote/{id}/warranty/edit` as a page shows an empty program list. For vehicle **915** the
  only program offered is "Automation Test Program" (option "default 1", term 20m/20000km);
  Save → `/quote/{id}/details?type=extended`, flash "Warranty saved". The contract is then made
  from the Extended warranty row's ⋯ menu → **Generate Contract** →
  `/quote/{id}/warranty/generate-contract` (`warranty_finalize[...]` form pre-filled from the
  quote; submit `#warranty_finalize_save`) → flash "Invoice #N ($…) is created" and the row
  shows the contract number (e.g. `26df1-844`, dealer `/warranty/844`, status Pending
  approval). The page warned "The delivery date has passed the acceptable timeframe…" with
  today's delivery date but saved anyway. That contract is immediately usable for a claim —
  see [claims.md](claims.md).

**Locale switch:** appending `?_locale=fr` / `?_locale=en` to any dealer URL switches the UI
language for the session (login page shows a "Français" link to `?_locale=fr`). Switch back
after a run so the shared account stays as found.

## `/quote/new/client` — step 1, the client

Heading "Create a quote". Form prefix `quote_client[...]`, one **Save** button.

**Optional query param `fromVehicleId={vehicleId}`** pre-attaches that vehicle to the quote
being created — see the entry-point gotcha above. Reached via a vehicle's Details page
("Create quote" header action), not via `/quotes` or `/quote` directly.

| Field | Type | Required |
|---|---|:---:|
| `email` | email | ✔ |
| `firstName`, `lastName` | text | ✔ |
| `company`, `distributorName` | text | — |
| `address` | text | ✔ |
| `address2` | text | — |
| `city` | text | ✔ |
| `province` | select | ✔ |
| `postalCode` | text | ✔ |
| `telHome` | text | ✔ |
| `telWork` | text | ✔ |
| `indianStatusCertificate`, `driversLicense` | text | — |
| `isAgreePolicy` | checkbox | ✔ |
| `isSendPolicy` | checkbox | — |

**`telWork` is required as well as `telHome`.** This is the one that trips people up — the
label does not read as mandatory, and the save fails with "This value should not be blank."
against `telWork` alone.

**`province` option values** — the client's province, *not* the dealership's:

`1` Québec · `2` Ontario · `3` British Columbia · `4` Alberta · `5` Manitoba ·
`6` Saskatchewan · `7` Nova Scotia · `8` New Brunswick · `9` Newfoundland and Labrador ·
`10` Prince Edward Island · `11` Northwest Territories · `12` Yukon · `13` Nanavut
*(spelled "Nanavut" in the build)*. Empty value = "Choose".

Validation is **server-side**: a bad submit round-trips to the same URL and re-renders the
form with `Error This value should not be blank.` beside each offending field.

---

## `/quote/{id}/details` — the hub

Heading `#{id} - {Client first last}`. Sections in order: **Client · Vehicle · Warranty ·
Financing · Sale · Compliance documents sent**.

| Control | Goes to |
|---|---|
| Back | `/quotes` |
| **Send compliance documents** (`btn btn-dark`) | `/compliance-documents/send?redirectUrl=/quote/{id}/details&clientEmail={client email}` |
| Edit (Client) | `/quote/{id}/client` |
| Edit (Vehicle) / Add a vehicle | `/quote/{id}/vehicle` |
| Vehicle name link | `/vehicle/{vehicleId}/details` |
| "Click here to create a warranty" | `/quote/{id}/warranty/edit` |
| Road Side Protection | `/quote/{id}/road-side-protection` |
| Permaplate | `/quote/{id}/road-side-protection` **on Dev (v2dev), 2026-11-01** | "Road Side protection program" (FR "Programme de protection de la route") | A different build from the staging row above. Two forms: `quote_auto_shield_make_model[...]` (VIN, vehicleMake, vehicleModel, vehicleYear; button **Continue**), hidden behind a Vehicle **Edit** toggle, and `quote_auto_shield[...]` (selectedTier radios — 5 AutoShield options with prices, e.g. "Protection Hasards PNEU + ROUE \| Standard \| 12 months \| 200$*"; `salePrice` labelled "Policy Sale price*", empty; hidden `action`; button **Save** / FR "Sauvegarder"). No stockNumber, vehicleCondition, odometerReading, date, financing or client fields, and no "Generate Contract" or "Save and Generate Contract" button. From the hub the Roadside Protection row's pencil opens this page in a modal instead of navigating. A warning alert lists existing AutoShield contracts for the same VIN. Contract details page: `/quote/{quoteId}/auto-shield-contract/{contractId}` (Contract ID, App Number, Status Code, dates, term, tier, product, client and vehicle sub-fields, en/fr PDF links via `/auto-shield-contract-pdf?pdfLink=…`). Dealer contract list: `/road-side-protection-contracts` (columns Autoshield contract ID, VIN, Client, Phone, Price, Actions). On Dev the quote vehicle step requires a Delivery date ("This value should not be blank.") |
| `/quote/{id}/permaplate` |
| DYR Rates | `/quote/{id}/dyr-rates` |
| Add a financing | `/quote/{id}/financing` — *disabled until prerequisites are met* |
| Create sale | `/quote/{id}/sales` — *disabled until prerequisites are met* |
| Add exchange vehicle | `/quote/{id}/exchange-vehicle?referer=…` |

**The send button appears on a brand-new quote with no vehicle, no warranty and no
financing.** It does not depend on the quote being complete. *(See the entry-point gotcha
above — needs re-verification against the crashing no-vehicle entry point.)*

---

## `/quote/{id}/vehicle` — step 2, the vehicle

Fields `quote_vehicle[vehicle]` (a select of the dealer's inventory, ~331 options, **the
option label is the VIN and the value is the vehicle ID**), `quote_vehicle[deliveredAt]`
(date text), `quote_vehicle[price]` (text). Save returns to `/quote/{id}/details`.

Vehicle `915` = `1FAHP35NX8W239204`, the 2008 Ford Focus recorded in
[test-centralized.md](../base-test/test-centralized.md). It is the first option in the list.

---

## The remaining quote stages

| Route | Heading | Shape |
|---|---|---|
| `/quote/{id}/warranty/edit` | `#{id} - {client}` | `quote_warranty[term]` radios plus many `components[]` checkboxes; Save |
| `/quote/{id}/road-side-protection` | "Road Side protection program" | `quote_auto_shield[selectedTier]` radios (5 tiers), salePrice, VIN, stockNumber, vehicleCondition select, odometerReading; **Save and Generate Contract** |
| `/quote/{id}/permaplate` | "Permaplate Quote" | `permaplate_id` radios (3), `option_ids[]` checkboxes; Save |
| `/quote/{id}/dyr-rates` | "-" | No form and no heading text — likely a rates display that needs prior data |
| `/quote/{id}/financing` | `#{id} - {client}` | applicant date of birth, type select, baseAmount, residualAmount, paymentFrequency, termMonths (80 options), interestRate, financingCompany (34 options); Save |
| `/quote/{id}/sales` | "Sales contract" | contractNumber, salesRepName, deliveredAt, signedAt, signedLocation, discountAmount, vehicleMarketValue, transitAmount, rdprmAmount, warrantyAmount …; Save |

For the Chubb creditor-insurance stage on a quote (`/quote/{id}/insurance`,
`/quote/{id}/insurance/create-contract`), see [chubb-insurance.md](chubb-insurance.md) — it
lives there with the rest of the Chubb feature knowledge rather than here.

---

## Permaplate ("Esthetic protection") contract lists — dealer and admin (mapped 2026-10-04, AP-2463 re-test)

The Permaplate program is now labelled **"Esthetic protection"** in the EN UI (sidebar items
and headings); routes and the admin catalogue still say `permaplate`.

| Portal | Route | Heading | Columns | Paging |
|---|---|---|---|---|
| Dealer | `/permaplate-contracts` (sidebar Contracts → "Esthetic protection") | "Esthetic protection contracts" | VIN · Client name · Client phone · Contract cost price · Actions | None seen (3 rows for dealer 1380) |
| Admin | `/admin/permaplate-contracts` (sidebar "Esthetic protection"; the product catalogue is the separate "Permaplate" item → `/admin/permaplate`) | "Esthetic protection Contracts" | Client · Dealer · Vehicle · Program · Actions | 10 per page, `?page=N` |

- **Neither list shows the contract number.** Find a contract by client name / VIN. On the
  admin list the eye icon links to `/admin/permaplate-contract/{id}`, whose heading carries
  the number ("Esthetic protection Contract PNA-0000000007").
- **Phone rendering (AP-2463 fix):** dealer "Client phone" cell and admin "Client" cell show
  `Cell: {work}` then `Home: {home}` on separate lines (`<br>`); admin numbers are `tel:`
  links under the client e-mail. Digits are shown as stored — no dashing applied
  (`Cell: 5145550101`, but a number entered as `124-123-1234` shows with dashes). A missing
  number drops its whole line (e.g. admin row shows only `Home: 5146906330`); a client with
  neither shows nothing.
- **Dealer Download** → `/quote/{quoteId}/permaplate-contract-download`, `target=_blank`,
  icon `fa-file-pdf`; returns HTTP 200 `application/pdf`,
  `Content-Disposition: inline; filename=permaplate-{contractId}.pdf`.
- The quote page `/quote/{id}/details` Client card shows the **home** number only, unlabelled.

### On Dev (v2dev) — Permaplate quote → contract form → PDF, mapped 2026-11-02 (AP-2428 s4)

Dev facts only; staging not re-checked. Dealer 1380, vehicle 915.

- **Product link on Dev:** dealer 1380 already has product **3 "10 ans"** (120 months) linked at
  `/admin/dealer/1380/permaplate` (tab "Esthetic protection" on the dealer details page). Product 3's
  options on Dev (`/admin/permaplate/3/details`): 17 Peinture – Céramique + Graphene 75.00 ·
  18 Extra care (5 ans couverture ) 70.00 (child of 17) · 19 Leather / Vinyl protection 70.00 (disabled) ·
  20 Antirouille – Rust+Sound (combo) 80.00 · 21 Autosaver 40.00 (max vehicle age 3, not offered for
  vehicle 915) · 22 Paintguard Ceramic, 23 Paintguard Express (disabled). Option edit form
  `/admin/permaplate/3/option/{id}/edit` — field `permaplate_option[dealerCost]`, Save → back to
  the details page with "Option saved successfully".
- **Quote Permaplate page** `/quote/{id}/permaplate` (heading "Permaplate Quote", card "Esthetic
  protection Quote"): the product radio `permaplate_id` is covered by its label — click
  `label[for=permaplate_3]`, not the input. Ticking option 17 enables **and ticks** option 18.
  Running total "Cost: N$" updates live. Save → `/quote/{id}/details`, "Esthetic protection quote
  saved successfully". The page stays editable after a contract exists.
- **Where the contract control is:** quote details → **Esthetic protection** row → ⋯ button →
  menu **Edit** (`/quote/{id}/permaplate`) · **Generate Contract** (`/quote/{id}/permaplate-create-contract`)
  · **Delete** (`/quote/{id}/cancel-product/permaplate`). After generation the menu is replaced by a
  PDF icon link → `/quote/{id}/permaplate-contract-download` (`target=_blank`).
- **Contract form** `/quote/{id}/permaplate-create-contract`, heading "Esthetic protection Contract",
  prefix `permaplate_contract[...]`. Section **"Vehicle identification"**: vehicleVin (text, required),
  vehicleOdometer (number), vehicleYear (number, read-only), vehicleMake / vehicleModel (text,
  read-only), deliveryDate (date, read-only), vehicleCylinders (text), vehicleTransmission (select
  Automatic/Manual), checkboxes vehicleIsDiesel, vehicleIsInjection, vehicleIsTurbo, vehicleIs4x4,
  vehicleIsFwd ("All Wheel Drive"). Section **"Owner information"**: ownerFirstName, ownerLastName,
  ownerOtherName ("Other name on file (Company's name)" — **not** prefilled from the client's
  company), ownerAddress, ownerCity, ownerProvince (**free-text input**, prefilled "Québec"),
  ownerPostalCode, ownerEmail, ownerPhoneRes (= client Tel home), ownerPhoneCell (= client Tel work),
  financingCompany (select, 34 options, default "Choose" — leaving it is accepted on Dev). Column
  **"Program Summary"**: Program Term, Start Date (= delivery date), End date (start + term), the
  selected options as a bullet list, one row "Total N$" — no "Cost Price", retail, subtotal, tax
  or grand-total line. Submit button "Generate Contract".
- **Generate Contract** → `/quote/{id}/details` with "Esthetic protection contract generated
  successfully" and "Invoice #N ($225) is created"; the invoice on `/invoice` is listed at the amount
  plus 14.975 % (225 → $258.69), description "#PNA-00000000NN …". A double click makes one contract.
  Blank VIN or Last name: browser `required` check plus server "This value should not be blank.";
  nothing is created. Opening the form URL on a quote with no Permaplate selection redirects to
  details with "Please create a quote first"; on a quote that already has a contract it redirects
  to details silently.
- **PDF download is broken on Dev (2026-11-02):** `/quote/{id}/permaplate-contract-download` returns
  HTTP 500 (French technical-error page) for every contract tried, including the older quote 6284.
- **Admin contract details** `/admin/permaplate-contract/{id}` on Dev shows only the contract number
  heading and its invoice table — no vehicle or owner fields.
- Contracts made on Dev by AP-2428: PNA-0000000017 (quote 6456, admin id 17), -18 (6457), -19 (6460).
- **Dev, 2026-11-02 (AP-2501 s4):** dealer 1380 still has **only product 3 "10 ans"** linked
  (`/admin/dealer/1380/permaplate`, "Link a product" / "Unlink"), so `/quote/{id}/permaplate` offers one term
  radio. The Dev catalogue `/admin/permaplate` ("Esthetic protection Terms") holds: 6 "2 ans (eligibility)"
  24 m (vehicle age 0–5) · 1 "3 ans" 36 m · 5 "3 Ans (Drive IP)" 36 m · 2 "5 ans" 60 m · 3 "10 ans" 120 m —
  all enabled — and 4 "Voici Vinh Le Corp traduit en français" 120 m (disabled). A test needing two terms
  must link a second one first. Options offered under "10 ans" for vehicle 915 (in page order):
  Antirouille – Rust+Sound (combo) 80$ · Peinture – Céramique + Graphene 75$ · Extra care (5 ans couverture ) 70$
  (disabled until 17 is ticked). Contract **PNA-0000000020** (quote 6555, admin id 20, invoice 941,
  "Invoice #941 ($80) is created"); quote 6556 (client Terme Second1102) has no product.

- **Dev, 2026-11-08 (AP-2459 s4) — the Permaplate contract form after the roadside-style redesign; supersedes the
  "Contract form" and "leaving it is accepted on Dev" facts above for the current Dev build.** Route unchanged
  (`/quote/{id}/permaplate-create-contract`, reached from the Esthetic protection row ⋯ → Generate Contract; there is no
  "Create Contract" button). H1 "Esthetic protection Contract", "Back" → details. Left: H4 **"Vehicle identification"**
  (collapsed line "Ford · Focus · 2008 · 1FAHP35NX8W239204 · CA$10,000.00" — the inventory price, not the quote's
  Price 25000 — with a "Vehicle details" toggle; hidden-by-toggle VIN input `permaplate_contract[vehicleVIN]`) and H4
  **"Owner identification"** (ownerFirstName*, ownerLastName*, ownerCompany, ownerAddress*, ownerCity*, ownerProvince*
  (select), ownerPostalCode*, ownerEmail, ownerTelHome, ownerTelWork — pre-filled from the client). Right: H4
  **"Product Summary"** (definition list: Program Term, Start Date, End date, **Financing company**
  `permaplate_contract[financingInformation][financingCompany]` (select, "Choose" + 34 lenders incl. AutoCapital Canada
  value 39), Selected protection products, Total) and the red "Generate Contract" button.
  - **Blank Financing company is now refused:** `POST … => 200`, the form returns with "ERROR This value should not be
    blank." above the Financing company select (red border, "1" badge on Product Summary); the other values are kept;
    no contract, no invoice (quotes 6689, 6691). The label shows no "*".
  - **With a company** (AutoCapital Canada): `POST … => 302` → details with "Esthetic protection contract generated
    successfully" and "Invoice #945 ($80) is created"; contract **PNA-0000000021** (quote 6690), invoice 945 $91.98.
  - PDF `/quote/6690/permaplate-contract-download` still answers **HTTP 500** (AP-2512) for a contract with a company.
  - Records made by AP-2459 on Dev: quotes 6689–6691 (clients `client.stage.2459001/002/003@yopmail.com`, vehicle 915).

- **Dev, 2026-11-08 (AP-2506 s4) — the redesigned Permaplate contract page in detail.** Source:
  `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2506_2026-11-08.md`.
  - **Option page order on `/quote/{id}/permaplate` for vehicle 915 (term "10 ans"):** 20 Antirouille – Rust+Sound
    (combo) 80$ · 17 Peinture – Céramique + Graphene 75$ · 18 Extra care (5 ans couverture ) 70$ (disabled until 17 is
    ticked). The first enabled option is **20**; ticking it ticks nothing else. Each option checkbox is covered by its
    label — click `label[for=option_{id}]`, not the input.
  - **Layout:** left `col-md-7` = H4 "Vehicle identification" + H4 "Owner identification"; right `col-md-5` (same top) =
    H4 "Product Summary" + the submit button "Generate Contract". The page has a hidden `#myModal` shell ("Loading...",
    display none) — not an open modal.
  - **"Vehicle details" toggle, expanded:** read-only Odometer at delivery, Year, Make, Model, Delivery date (= quote
    delivery date), Cylinders, Engine size, Engine size unit, Fuel type, Designation, **Vehicle Price (the inventory price,
    10000.00 — not the quote's vehicle-step Price 25000)**, Transmission, Condition, Turbo engine, 4x4, All Wheel Drive,
    Diesel, Injection; the only editable vehicle field is VIN.
  - **Owner identification:** every field editable; pre-filled from the client (province as the select "Québec", phones
    as stored, undashed). Required `*`: First name, Last name, Address, City, Province, Postal code.
  - **Product Summary:** Program Term "10 ans", Start Date (= delivery date) and End date (start + term) are plain text —
    the start date cannot be edited; Selected protection products lists the ticked options only (not the term); Total =
    the quote's Esthetic protection cost, no tax.
  - **Submit:** a blank Last name gets past the browser and the server answers `POST … => 200` with "This value should
    not be blank." under the field, other values kept, nothing created. With a financing company the first submit is
    accepted (no Stock number, In service date or dashed phone needed here, unlike the roadside page).
  - **After a contract exists** the quote row shows the contract number as a link to `/quote/{id}/permaplate-contract`
    beside the PDF icon; the ⋯ menu is gone, and typing `/quote/{id}/permaplate-create-contract` still redirects (302)
    silently to the details page.
  - **Quote page subtotal:** on quotes 6692–6695 the Esthetic protection row's amount is CA$80.00 and the subtotal counts
    it (CA$25,080.00) — the "-" described under AP-2516 (2026-11-01) was not seen.
  - Records made by AP-2506 on Dev: quotes 6692 (no contract), **6693** (contract **PNA-0000000022**, invoice **946** $80;
    PDF download HTTP 500, AP-2512), 6694 and 6695 (submits refused, no contract).

- **Dev, 2026-11-15 (AP-2501 s4) — a second term, the Permaplate contract page and the quote "check out" page.** Source:
  `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2501_2026-11-15.md`. Dev facts only; staging not checked.
  - **Linking a second term to dealer 1380:** `/admin/dealer/1380/permaplate` → "Link a product" opens a **modal**
    (not a page) headed "Link a Esthetic protection product to dealer Test QA staging", select "Permaplate product*"
    listing only the unlinked products ("2 ans (eligibility)", "3 ans", "3 Ans (Drive IP)", "5 ans", "Voici Vinh Le Corp
    traduit en français") → Save → alert "Permaplate product linked". Row "Unlink" → modal "Unlink a Esthetic protection
    product" ("Please confirm that you want to unlink dealer Test QA staging to the Esthetic protection 5 ans"), buttons
    "Continue" / "No" → alert "**Esthetic protection** product unlinked". AP-2501 linked 2 "5 ans" at 10:44Z and unlinked it
    at 10:46Z; dealer 1380 is back to **only 3 "10 ans"**.
  - **Term "5 ans" for vehicle 915:** radio `permaplate_2`, listed **before** "10 ans" on `/quote/{id}/permaplate`. Options
    in page order: 11 Intérieur – Fiberguard 35$ · 12 Intérieur – Leatherguard 40$ · 10 Paintguard premium plus 40$ ·
    27 Extra care (5 ans couverture ) 75$ (disabled). No age or eligibility rule stopped it for vehicle 915 (2008). Option
    11 alone → Cost 35$; contract Program Term "5 ans", End date = start + 5 years.
  - **Permaplate contract page (row ⋯ → Generate Contract, `/quote/{id}/permaplate-create-contract`) on 2026-11-15:** same
    two-column layout as 2026-11-08, with two changes — the collapsed vehicle line now shows the **quote's** price
    ("Ford · Focus · 2008 · 1FAHP35NX8W239204 · CA$20,000.00"), and "Product Summary" is an **H3**. Financing company is
    still `#permaplate_contract_financingInformation_financingCompany` ("Choose" + 33 lenders; AutoCapital Canada first).
    Submit with AutoCapital Canada → details with "Esthetic protection contract generated successfully" and
    "Invoice #956 ($35) is created"; contract **PNA-0000000028** (quote 6709).
  - **Quote "check out" page (AP-2551):** the quote page header's "Generate Contract" goes to `/quote/{id}/checkout`, H1
    "Checkout quote #{id}", "Back" → details, two cards **"Vehicle"** (make/model/year, VIN, Mileage, Designation; "Edit"
    reveals `checkout_vehicle[vehicleVIN]`, `checkout_vehicle[vehicleDeliveredAt]`, Save) and **"Client"** (name, address,
    email, phones; "Edit" reveals the `checkout_client_save[client][…]` form, Save). Seen on quote 6709 **after** its
    Permaplate contract existed: no product or Financing company card was shown. The Permaplate contract is still made from
    the Esthetic protection row's ⋯ menu.
  - Records made by AP-2501 on Dev, 2026-11-15: quote **6709** (client `terme.second.1115@yopmail.com`), contract
    **PNA-0000000028**, invoice **956** ($35.00, Grand Total $40.24).

### On Dev (v2dev) — quote details "Summary of products", product menus, cancel-product and GAP, mapped 2026-11-02 (AP-2493 s4)

Dev facts only; staging not re-checked. Dealer 1380, vehicle 915, quotes 6461–6469.

- **Layout:** `/quote/{id}/details` shows the products in a right-hand card **"Summary of products"**:
  vehicle row (price, delivery date, pencil → `/quote/{id}/vehicle`), then Extended warranty ·
  Roadside Protection · Gap Insurance · Creditors insurance (with the GAP boilerplate under it) ·
  Esthetic protection, then **Subtotal**. An empty product shows "- None Selected -" (Permaplate "-")
  and a red "+" that opens the product form **in a modal**. The heading appends the VIN
  ("#6461 - Annul Produit2493-001 1FAHP35NX8W239204"). Header actions: Back · Send compliance
  documents · **Archive** (`/quote/{id}/cancel`, not shown on an archived quote).
- **Saving the client via `fromVehicleId=915`** already attaches the vehicle at price 10,000 and
  today's delivery date; the vehicle step overwrites them.
- **Product row menu:** a saved product without a contract has a chevron (expands details) and a
  "⋯" dropdown: **Edit · Generate Contract · Delete**. Delete opens a confirmation modal ("Cancel a
  product - {product}" / "Are you sure you want to cancel this product: {product}?" / buttons "Yes,
  cancel the product" and "No"; no × icon; Escape and a backdrop click close it). Confirming → flash
  "The product has been cancelled", the row returns to "- None Selected -" with its "+".
  Routes (rendered in the DOM even while the menu is closed):
  `/quote/{id}/cancel-product/warranty` · `…/roadside` · `…/permaplate` · `…/creditors` · `…/gap`.
  Generate Contract routes: warranty `/quote/{id}/warranty/generate-contract`, roadside
  `/quote/{id}/road-side-protection-create-contract`, Permaplate `/quote/{id}/permaplate-create-contract`,
  creditor `/quote/{id}/insurance/create-contract`, GAP `/quote/{id}/insurance/create-contract/gap`.
  A product with a contract (e.g. creditor AVP000169) has no "⋯" — only the contract number and a PDF link.
  An **archived** quote still offers Delete (quote 6245).
- **Subtotal (Dev):** vehicle price + the row amount of each product: warranty sale price (not its
  Cost), Roadside policy sale price, GAP total premium before tax, creditor monthly premium. The
  **Esthetic protection (Permaplate) cost is not counted** — its amount column is "-" (AP2493_011/012 FAIL).
- **Warranty modal (vehicle 915):** program "Automation Test Program", one term radio "20m/20000km",
  required **Sale price*** text field; row then shows Cost / Commission / amount (1,000 / 500 / 1,500
  for sale price 1500).
- **GAP insurance on a quote:** the Gap Insurance "+" → `/quote/{id}/gap-insurance` (modal "Gap
  Insurance Quote"): Rate table* (only "TGGAP"), Language*, Tax exempt*, **Gap Term*** — no DOB,
  payment or residual fields. "Get Quote" → flash "GAP insurance quote saved successfully"; row shows
  the premium (3,094.00 for 60 months on 25,000 financed) and a Gap coverage table. Needs a saved
  financing first.
- **Creditor insurance on Dev** (`/quote/{id}/insurance`): form prefix `quote_financing_insurance_chubb[...]`
  (`language`, `taxExempt`, `formCompound`, `lifeType`, `lifeTerm`, `lifeFor`, critical illness and
  disability blocks). Premium 18.58$/m without GAP, 20.88$/m with GAP (PM30, Life Decreasing 60,
  Borrower, 25,000 financed). The create-contract page is a long pre-filled form; its submit button is
  **"Generate Contract"** → "Chubb insurance contract created successfully" (~8 s).
- **Financing form** prefix `quote_financing[...]`: `applicant][dateOfBirthText]`, `applicant][province]`,
  `type`, `dueType`, `baseAmount`, `residualAmount`, `paymentFrequency`, `termMonths`, `interestRate`,
  `financingCompany`. 25,000 / 0 / Monthly / 60 / 6.99 → payment 494.91$ Monthly.
- **Roadside on Dev** saves with a plain "Save" and no contract (see the Roadside row above); vehicle
  915 shows a duplicated warning "There's already a contract created for the same VIN. Contract #2697, 2698".
- **Permaplate page** opens empty after a cancel (the cancelled selection is not kept) and accepts a
  save with no option ticked (stores "Cost: CA$0.00$").
- **Archived quotes:** the Archived tab of `/quotes` is the route `/quotes/archived`.
- Records made by AP-2493 on Dev: quotes 6461–6469 (clients `client.stage.947`–`955`), Chubb creditor
  contract **AVP000169** on quote 6466.

### On Dev (v2dev) — "Download all documents" on the quote page (AP-2496), mapped 2026-11-02 (AP-2496 s4)

Dev facts only; staging not checked. Dealer 1380, vehicle 915. Source:
`qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2496_2026-11-02.md`.

- **The action:** one link "Download all documents" (FR `?_locale=fr`: "Télécharger tous les documents"),
  `href="/quote/{id}/documents/download"`, `target="_blank"`, in the last row of the "Summary of products"
  table, directly under Subtotal. Seen on quotes that hold a generated contract (6040 warranty + sale,
  6480 Chubb creditor). **Not shown** on a quote with no product (6486, 6488), with a product saved but no
  contract (roadside 6484/6487/6489, Permaplate before Delete on 6485), or after the only product was
  deleted (6485).
- **The download is broken on Dev (2026-11-02):** `/quote/{id}/documents/download` returns HTTP 500
  (French "Erreur — Désolé, l'application éprouve des difficultés techniques" page, `text/html`) for every
  quote tried — 6040 (2×), 6480, 6486, 6488 (2×). On 6040 both parts download on their own, so the merge
  itself fails (AP2496_008 FAIL).
- **Individual document PDFs on Dev:** warranty `/warranty/{contractId}/pdf` → 200 `application/pdf`,
  `inline; filename=contrat.pdf` (contract 671: 5 pages); sale `/quote/{id}/sales/pdf` → 200, same
  disposition (quote 6040: 6 pages); Chubb creditor `/quote/{id}/chubb/insurance/contract-pdf` → **HTTP 500**
  on quote 6480 (2026-11-02).
- **Saving a Permaplate product makes no contract on Dev:** after Save the Esthetic protection row shows the
  product and cost, amount "-", no `PNA-` number and no `permaplate-contract-download` link; its ⋯ menu offers
  Generate Contract and Delete. Delete → modal "Cancel a product - Esthetic protection" → "Yes, cancel the
  product" leaves the row at "-".
- **Admin Esthetic protection contract pages show no quote id on Dev** (`/admin/permaplate-contract/{id}` for
  10, 11, 14, 15, 16): no `/quote/{id}` link or quote number — so another dealership's quote id cannot be found
  there.
- Records made by AP-2496 on Dev: quotes 6484–6489 (clients `client.stage.961`–`966`); no contract created.

### On Dev (v2dev) — "Download all documents", roadside row download and the dealer warranty cancel (AP-2496), mapped 2026-11-19 (AP-2496 s4 re-run)

Dev facts only; staging not checked. Dealer 1380, vehicle 915. Source:
`qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2496_2026-11-19.md`.

- **Still broken (2026-11-19):** `/quote/{id}/documents/download` returns HTTP 500 (French "Erreur" page) on quotes 6906, 6908,
  6909, 6910 — with a warranty contract, with warranty + roadside contracts, and with no product (AP-2519 still open).
- **The action** is unchanged: one link under Subtotal (last row of "Summary of products"), FR "Télécharger tous les documents",
  `target="_blank"`. Shown on an **archived** quote that holds a contract (6912). **Hidden** on a quote whose only warranty
  contract is cancelled (6911), on a quote with no product (6908), and after a Permaplate product with no contract is cancelled (6907).
- **Roadside download icon on the quote row is broken:** `/quote/{id}/road-side-protection-contract-download` returns HTTP 500
  (`text/html`) for every roadside contract tried — quotes 6909 (contract 2805), 6899 (2803), 6856 (2793), 6597 (2782). The same
  contract's PDF opens from `/quote/{id}/auto-shield-contract/{contractId}` → "en" / "fr" links (`/auto-shield-contract-pdf?pdfLink=…`,
  200 `application/pdf`, `inline; filename="autoShield.pdf"`), served from the AutoShield **test** container `autoshieldcontarinertest`.
  The roadside contract details page also shows a **Cancel** button (not exercised).
- **Roadside contract creation works (AP-2518 fixed):** `/quote/{id}/road-side-protection-create-contract` 200; with Stock number,
  In service date `2008-06-01` and Home phone `514-555-0101` one submit → 302 after ~8 s → contract on the row.
- **Warranty contract PDF** `/warranty/{id}/pdf`: 200 `application/pdf`, `inline; filename=contrat.pdf`, **3 pages** read with a PDF
  reader (the raw `/Type /Page` count gives 5 — do not use it). Page 1 title "WARRANTY PROGRAM", pages 2–3 "GENERAL CONDITIONS OF
  WARRANTY PROGRAM - CONTRACT". The program name ("Automation Test Program") and the term label ("20m/20000km") are **not printed**:
  page 1 shows the term as "20 20000 km default 1" and the contract number (e.g. `26df1-856`) after "Merchant # NNNN".
- **Dealer warranty cancel (AP-917) exists on Dev:** `/warranty/{id}` of a newly generated (not approved) contract shows "File a
  claim", **Cancel** (`/warranty/{id}/cancel`) and "Request e-signature". Cancel opens modal "Cancel contract — Please provide a
  reason for cancellation" with one select (Vehicle not delivered · Warranty refused by the vehicle owner · Warranty refused by the
  creditor or financial institution · Warranty created in error · Warranty is a test and not valid for sale) and **Save** → flash
  "The warranty is cancelled successfully"; the Cancel and File a claim links disappear; the contract is listed on
  `/admin/warranty/cancelled`; the quote row shows "Cancelled". The cancelled PDF still has 3 pages, no longer prints the contract
  number and prints "CANCELLED" instead (page 1 "Merchant # NNNN CANCELLED", pages 2–3 "Application # NNNN CANCELLED") — AP-708.
- **Admin warranty details still show no quote id** for other dealers' contracts (842, 838, 833, 835 checked), so another
  dealership's quote id cannot be found there either.
- **Archive:** quote header **Archive** (`/quote/{id}/cancel`) opens modal "Archive quote for {client} — … Yes, archive the quote / No";
  → flash "The quote has been archived", the quote is listed on `/quotes/archived`, and the header no longer shows Archive.
- **A dealer warranty cancel creates a credit memo** (Dev, 2026-11-19 re-run): the Admin Cancelled tab row shows the contract's
  invoice ("Paid") and a "Credit Memo #N — Applied to invoice" (26df1-856 → #964, 26df1-858 → #967); the merchant/application
  number printed with "CANCELLED" differs per contract (1012, 1014).
- **The roadside contract PDF** (contract details page "en" link, contract 2806) has 7 pages, page 1 "Road Hazard Protection UNLIMITED
  Service Contract …", and carries none of the warranty PDF's headings, contract number or "CANCELLED".
- Records made by this run: quotes 6906–6913 (clients `client.stage.2496001`–`2496004`, `2496006`, `2496007`, `2496007.1119`,
  `2496010`), warranty contracts 26df1-853 … 26df1-858 (857 on the archived quote, 856 and 858 cancelled), AutoShield contracts 2805
  (quote 6909) and 2806 (quote 6913).

### On Dev (v2dev) — inventory add-vehicle form and the add-extended-warranty modal's vehicle form (AP-2497), mapped 2026-11-02 (AP-2497 s4)

Dev facts only; staging not checked. Dealer 1380. Source:
`qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2497_2026-11-02.md`.

- **Inventory add form** `/vehicle/new/edit/PASSENGER` ("Add a vehicle", form prefix `vehicle[...]`, button **Save**):
  VIN* (text + lookup button — do not use), Brand* `vehicle[make]` (select; choosing one re-renders the form to load
  Model — wait ~1.5 s), Model* `vehicle[model]`, Year* (number), Vehicle Price*, Kilometers* (text), Condition*
  (new/used/reconstructed, default new), Fuel type* (GASOLINE default, BEV, DIESEL, HYBRID), Transmission* (Automatic
  default/Manual), **Cylinders*** and **Engine size*** (text, no default — must be filled), Engine size unit* (Litre
  default/Watts/KW), Designation* (Particular default/Commercial), Turbo / 4x4 / All Wheel Drive checkboxes, then optional
  manufacturer-warranty dates and max mileage. An empty Kilometers is refused server-side ("This value should not be
  blank.") — **a vehicle without mileage cannot be made here**; the vehicle-first quote form `/quote/new/edit-vehicle`
  makes one (no Kilometers field). Save → `/vehicle/{id}/details` ("Vehicle saved"). The details page shows only
  make/model/year, VIN, Mileage and Designation; fuel type is on `/vehicle/{id}/edit`. Quote "Edit" link for the vehicle:
  `/vehicle/{id}/edit/PASSENGER`.
- **Add-extended-warranty modal** (the "+" on the Extended warranty row; body from `GET /quote/{id}/warranty/edit`):
  top section "Vehicle" with a summary line "{Make} {Model} {Year} · {km} km · {FUEL}" and an **Edit** link, then
  "Program — Choose one of the available program." (program headings with term radios), **Sale price***, Save.
  - The vehicle form `quote_warranty_vehicle[...]` (`novalidate`) has **five** fields: Brand `#quote_warranty_vehicle_make`
    (select), Model `#quote_warranty_vehicle_model` (select), Year `#quote_warranty_vehicle_year` (number),
    Kilometers `#quote_warranty_vehicle_kilometers` (text), Fuel type `#quote_warranty_vehicle_fuelType` (select: Choose,
    GASOLINE, BEV, DIESEL, HYBRID); button **Update vehicle**. No Vehicle type field (AP2497 F1).
  - For a vehicle with every value stored, the form is **collapsed** until Edit is clicked; for a vehicle with no
    kilometres it opens expanded (Kilometers empty, Fuel type "Choose") above the notice "There are no eligible program
    for the vehicle. Please contact us for more information."
  - "Update vehicle" → `POST /quote/{id}/warranty/edit` (AJAX, 200 HTML) re-renders the modal in place (URL unchanged):
    saved values in the summary line, program list re-evaluated, form **collapsed again**. Changing Brand posts the same
    form with `refresh=1` to reload Model and also collapses the form. Server errors ("This value should not be blank.",
    "Please enter a valid year.", "Please enter a valid number of kilometers (0 or more).", "This value is too long. It
    should have 15 characters or less.") render under the field **inside the collapsed form**, so they are hidden until
    Edit is clicked (AP2497 F3). Invalid submits save nothing.
  - Saving updates the **inventory vehicle itself** (its details/edit pages show the new values).
  - Boundaries seen: Year 2030 rejected; Kilometers 0 accepted; 16 digits and 1500.5 rejected; Year number input refuses
    letters as typed.
  - For a stock Toyota Corolla 2022 at 15000 km the modal lists 11 programs; at 25000 km, 9 (Test Program and
    Automation Test Program drop out, and AP Option 3 loses 12m/10000km).
- Records made by AP-2497 on Dev: vehicles 1082–1097, quotes 6490–6505 (clients `client.stage.970`–`984`; quote 6505 has
  no client — made by the vehicle-first form); quote 6491 holds an extended warranty (no contract).

### On Dev (v2dev) — the extended-warranty Generate Contract page after AP-2503, mapped 2026-11-02 (AP-2503 s4)

Dev facts only; staging not checked. Dealer 1380. Source:
`qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2503_2026-11-02.md`.

- **Where the action is (verified — it came from the automation code):** `/quote/{id}/details` → "Summary of products"
  → **Extended warranty** row → **⋯** dropdown: **Edit** (`/quote/{id}/warranty/edit`) · **Generate Contract**
  (`/quote/{id}/warranty/generate-contract`) · **Delete** (`/quote/{id}/cancel-product/warranty`). The chevron beside
  "Extended warranty" expands "Program AP 100m/20000km Start date: …" and "Cost … Commission …". After a contract exists
  the ⋯ is replaced by the contract number link (`APOP01-845` → `/warranty/{contractId}`) and a PDF icon
  (`/warranty/{contractId}/pdf`, 200 `application/pdf`, `inline; filename=contrat.pdf`), and "Download all documents"
  appears under Subtotal.
- **The page** (a full page, not a modal; HTTP 200 when typed directly): heading **"Extended Warranty Contract"**, "Back"
  → `/quote/{id}/details`. A red alert "The delivery date has passed the acceptable timeframe. Please update the delivery
  data and the warranty start date" shows even for today's delivery date and does not stop a submit.
  - **Left column:** H4 **"Vehicle identification"** — VIN* (`vinlookup`), Mileage*, Year*, Make*, Model*, Delivery date
    (`datepicker`), Cylinders*, Engine size*, Vehicle transmission* (select), Vehicle condition (select), checkboxes Diesel /
    Turbo / 4x4 / FWD — **all editable** (none read-only, AP2503 F2). H4 **"Owner information"** — Client first name*,
    last name*, company, address, address2, city, province* (select), postal code, email*, tel home, tel work, Indian status
    certificate, drivers license — pre-filled from the quote client. H4 **"Financing information"** — a "Financing
    Company" picker (select; each option carries `data-name/address/city/province/postalCode/phone` and fills the fields
    below), then Financing company name*, phone*, address*, city*, province*, postal code* (text, `required`).
  - **Right column:** H3 **"Program Summary"** — Program Term ("Garantie de base AP — option 1"), Start Date (editable
    `datepicker`, defaults to the delivery date; earlier dates accepted), End date (text, not recalculated on screen),
    Sale price (editable text, = the warranty sale price, no tax). **No vehicle delivery date in the summary** (AP2503 F1).
    Then the button **"Generate Contract"** (`#warranty_finalize_save`), a link "Open PDF in new tab" →
    `/quote/{id}/warranty/pdf`, and an embedded PDF preview (`<embed>` of the same URL): the warranty contract draft
    ("# CONTRAT: incomplete", "example" watermark, 3 pages).
  - Form `warranty_finalize[...]`, POST to the same URL. Fields: `vehicleVIN`, `vehicleKilometers`, `vehicleYear`,
    `vehicleMake`, `vehicleModel`, `vehicleDeliveredAt`, `vehicleCylinder`, `vehicleEngineSize`, `vehicleTransmission`,
    `vehicleCondition`, `vehicleIsDiesel/Turbo/4x4/FWD`, `clientFirstName` … `clientDriversLicense`, `financingCompany`,
    `financingCompanyName/Phone/Address/City/Province/PostalCode`, `dateStart`, `salePrice`.
- **Financing section:** with a quote financing the company's name, address, city, province and postal code are
  pre-filled (picker left at "Choose"; AutoCapital Canada has no phone, so phone stays empty and the submit still
  goes through). With **no financing** all six company fields are empty and the browser's `required` check refuses the
  submit with no on-page message (AP2503 F3) — picking a company in the picker lets it through.
- **Submit:** → `/quote/{id}/details` with "Invoice #N ($456.00) is created" (invoice = the warranty **cost**, not the
  sale price). The contract lists at `/warranty` (Start Date = the date entered on the page; status Pending approval).
  An owner field edited on the page (e.g. tel work) goes onto the contract PDF only; the quote client keeps its value.
  An empty Last name is refused by the browser check (no request sent). `/warranty/{id}` shows only Details / Invoices
  tabs, a "Quote" link and "Open PDF in new tab"; the start date is readable on the `/warranty` list and in the PDF
  ("Start Date: …").
- **Inventory add form** needs Cylinders and Engine size (no default) — `4` and `1.8` used. A new Toyota Corolla 2023,
  12000 km is offered 12 extended-warranty programs; the first is "Garantie de base AP" (option 1 → 100m/20000km; AP
  Option 3 → 12m/10000km, 12m/20000km), cost CA$456.00.
- Records made by AP-2503 on Dev: vehicles 1125–1129, quotes 6557–6561 (clients `client.stage.2503001/004/007/008/009`);
  contracts **APOP01-845** (quote 6558, invoice 942), **APOP01-846** (6559, invoice 943), **APOP01-847** (6561, invoice 944).

### On Dev (v2dev) — the extended-warranty Generate Contract page redesigned as the "check out" page, mapped 2026-11-15 (AP-2503 s4)

Dev facts only; staging not checked. Dealer 1380. Supersedes the **page layout** of the 2026-11-02 section above (the
action location, submit landing and `/warranty` list are unchanged). Source:
`qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2503_2026-11-15.md`. Stories behind the change (all
"Deploy to staging" on 2026-11-15): AP-2544 (vehicle card), AP-2545 (owner card), AP-2546 (financing card), AP-2559 /
AP-2560 (errors inside the cards), AP-2551 / AP-2562 (quote checkout); AP-2550 and AP-2561 "In Progress".

- **Left column:** H4 **"Vehicle identification"** — a collapsed card: summary line "Make · Model · Year · VIN · price",
  chevron button "Vehicle details" reveals Kilometers, Year, Make, Model, Delivery date, Cylinders, Engine size, Engine
  size unit, Fuel type, Designation, Vehicle Price, Transmission, Condition, Turbo engine, 4x4, All Wheel Drive as
  **read-only text**, and **VIN** as the only input (`warranty_finalize[vehicleVIN]`, required, editable). H4 **"Owner
  identification"** — `ownerFirstName*`, `ownerLastName*`, `ownerCompany`, `ownerAddress*`, `ownerAddress2`, `ownerCity*`,
  `ownerProvince*` (select), `ownerPostalCode*`, `ownerEmail*`, `ownerTelHome*`, `ownerTelWork*`,
  `ownerIndianStatusCertificate`, `ownerDriversLicense`, pre-filled from the quote client.
- **Right column:** H4 **"Financing information"** only when the quote has a financing — a resume line ("AutoCapital
  Canada · CA$25,000.00 · 60 months · 6.9900% · CA$494.91 Monthly") and, behind the "Financing details" chevron,
  Financing company, Creditor address, Net amount financed including RDPRM, Payment frequency, Payment per period, Due
  type, Financing type, Loan term, Residual value, Interest rate. **Absent** on a quote without financing. Then H3
  **"Product Summary"** — Program Term, Program, Term, Start Date (`dateStart`, datepicker, defaults to the delivery
  date, earlier dates accepted), End date (text), **Financing company** (`financingInformation][financingCompany]`,
  required select; pre-selected from the quote financing, else "Choose"), Sale Price (text, **not editable**), Cost,
  Commission. Then the button "Generate Contract" (`#warranty_finalize_save`). **No PDF preview and no "Open PDF in new
  tab" link** (the draft `/quote/{id}/warranty/pdf` still answers 200).
- **Validation is server-side:** the form POSTs even with an empty required field; the page comes back at the same
  address with "ERROR This value should not be blank." under the field and a red count badge on its card. An empty
  Financing company on a no-financing quote is refused this way (AP-2532). **An empty Start Date returns HTTP 500**
  (error page "Erreur — Désolé, l'application éprouve des difficultés techniques"), 2026-11-15.
- **Submit:** POST → 302 → `/quote/{id}/details`, "Invoice #N ($456.00) is created" (= warranty cost); the row shows
  the contract link and PDF icon; **the quote's client is updated** with the owner values edited on the page (AP-2545).
- The quote page header also has "Generate Contract" → `/quote/{id}/checkout` (AP-2551), not used by AP-2503.
- The direct `/quote/{id}/warranty/edit` page lists the programs as empty headings (`#program-`); the add modal from the
  row's "+" names them ("Garantie de base AP" first, option 1 → 100m/20000km).
- Records made by AP-2503 on Dev, 2026-11-15: vehicles 1231–1235, quotes 6703–6707 (clients
  `client.stage.2503001/004/007/008/009.111509@yopmail.com`); contracts **APOP01-848** (quote 6704, invoice 952),
  **APOP01-849** (6705, invoice 953), **APOP01-850** (6707, invoice 954).

### On Dev (v2dev) — the add-roadside-protection modal after AP-2498 (VIN + Year form), mapped 2026-11-02 (AP-2498 s4)

Dev facts only; staging not checked. Dealer 1380. Source:
`qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2498_2026-11-02.md`.

- **Entry:** the red **+** on the quote's "Roadside Protection" row (`href=/quote/{id}/road-side-protection`) opens the
  flow **in a modal**; the URL stays `/quote/{id}/details`. After the first **Continue** the row shows "CA$0.00" and a
  "⋯" menu (Edit · Generate Contract · Delete) instead of the +; ⋯ → **Edit** re-opens the same modal.
- **Modal layout:** heading "Vehicle" with an **Edit** link (`button.btn-link`, toggles a `collapse`), then the form
  `quote_auto_shield_make_model[...]`: `VIN` (text, label "VIN"), `vehicleMake` (Bootstrap-select, label "Make", 151
  makes incl. RV brands and "test test"), `vehicleModel` (label "Model", first option "Choice" once a Make is chosen),
  `vehicleYear` (number, label "Year"), button **Continue** (`[continue]`), hidden `[_token]`. No field has the
  `required` attribute, no label has "*", no VIN lookup button and no `vinlookup` class (2026-11-02).
- **Below the form:** either a red `alert alert-danger` "No road side protection products are available for this
  vehicle." (the ticket's "In order to get a quote for road side protection, please specify the make and model of the
  vehicle." never appears), or "Product info" — form `quote_auto_shield[...]`: `selectedTier` radios (5 tiers),
  `salePrice` "Policy Sale price*", hidden `action`, **Save**. No "Save and Generate Contract", VIN, stock number,
  condition or odometer field (AP-2508).
- **Expanded vs collapsed:** with no products the form is open; when products are listed (on open, or after any
  Continue that returns products) the fields are collapsed and only a summary line "{Year} {Make} {Model} · {VIN}"
  shows until Edit is clicked (AP2498_002/003/009/010/011/013).
- **Prefill:** VIN and Year from the RSP program, else from the vehicle; Make/Model from the RSP program only (a new
  quote shows "Choose"). After a submit the RSP values win over the vehicle's; the inventory vehicle is not changed.
- **Continue** → `POST /quote/{id}/road-side-protection` (AJAX, 200) re-renders the modal in place, no reload. Choosing
  a Make → `GET /quote/{id}/road-side-protection/get-models?make={id}%3A{Name}` and clears the chosen Model. An empty
  VIN is accepted (no browser or server error) and still saves Make/Model.
- **AutoShield on Dev:** no products while Make/Model are empty; with any Make/Model (Toyota Corolla, Honda Accord, years
  2003–2022, even an empty VIN) the same 5 tiers: PNEU + ROUE Standard 12 m 200$ · 24 m 300$ · ($4,000 Aggregate) 12 m
  123$ · ($10,000 Aggregate) 12 m 316$ · Routiers ILLIMITE 12 m 445.5$.
- **Inventory add form on Dev refuses an empty VIN** ("Error This value is required." under VIN) — a no-VIN vehicle
  cannot be made at `/vehicle/new/edit/PASSENGER`.
- Records made by AP-2498 on Dev: vehicles 1106–1118, quotes 6514–6526 (clients `client.stage.2498001`–`2498014`,
  no 004); roadside program rows (CA$0.00) on 6516–6518 and 6521–6526; no contract generated, no Save pressed.

### On Dev (v2dev) — the GAP / creditors add modal with the embedded financing form (AP-2499), mapped 2026-11-02 (AP-2499 s4)

Dev facts only; staging not checked. Dealer 1380, vehicle 915, quotes 6533–6544. Source:
`qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2499_2026-11-02.md`.

- **How it opens:** the "+" on the Gap Insurance row (`/quote/{id}/gap-insurance`) or the Creditors insurance row
  (`/quote/{id}/insurance`) loads that route by AJAX into a Bootstrap modal on `/quote/{id}/details`; the URL does not
  change. Wait for the text "Interest rate" before typing — pressing Escape while it loads closes the empty modal.
  Opening either route as a page shows the same content without the modal.
- **No "Please add a financing…" alert any more.** On a quote with no financing both modals show only a block
  **"Financing"** (Edit toggle on the right, expanded) and nothing below it.
- **Financing form** (prefix `quote_financing[...]`): Date of birth* `applicant][dateOfBirthText` (text + date picker),
  Province* `applicant][province` (pre-selected Québec), Type* (Choose / Financing / Lease / Finance lease),
  "Net amount financed including RDPRM*" `baseAmount` (text), Residual* `residualAmount` (text, **required** — an empty
  residual is refused with "This value should not be blank."), Payment frequency* (Choose / Monthly / Bi-Weekly /
  Weekly), Term months* (**drop-down**, 3–240 in steps of 3), Interest rate* (text), Financing company* (Choose + 34),
  a hidden checked checkbox `dueType`, button **Save**. Every drop-down has an empty "Choose" option.
  Server validation inside the modal: "This value should not be blank." per empty field (date of birth was not flagged
  when the post failed on Residual); `abc` in the base amount → "This value is not valid."; interest rate `-5` was not
  flagged on its own. A refused post stores nothing.
- **Once a financing exists** the Financing block opens **collapsed** to one line, e.g. "Financing · 60 months ·
  25,000.00$ · AutoCapital Canada"; the fields (holding the stored values) appear only after **Edit**
  (AP2499_004 FAIL, 2026-11-02). Below it: **"Gap Insurance Quote"** (Rate table* TGGAP, Language* English, Tax
  exempt* No, Gap Term* text, **Get Quote**) or **"Creditors Insurance Quote"** (prefix
  `quote_financing_insurance_chubb[...]`: language E/F, taxExempt 1/0, formCompound `GC6201MQ:PM30`/`PM50`,
  lifeType DECREASING / DECREASING_ACC, lifeTerm, lifeFor BORROWER, critical illness and disability blocks,
  **Get Quote**). After a creditor quote, the re-opened modal (row ⋯ → Edit) shows a "Coverage" table between the
  financing block and the form.
- **Save in the GAP modal on a quote with no financing** posts by AJAX and the modal reloads in place (financing
  collapsed, GAP form below). **Save in the creditors modal on a quote that already has a financing** posts to
  `/quote/{id}/insurance` → 302 → `/quote/{id}/details`, and that whole page is drawn **inside** the modal
  (AP2499_006 FAIL). The financing is saved either way.
- **Get Quote** (GAP or creditors) is a normal page post: the quote page reloads with "GAP insurance quote saved
  successfully" / "Chubb insurance quote saved successfully" and the modal closes; the premium shows only on the row
  (AP2499_007/008 FAIL). A creditors Life term of 999 was priced as a 60-month term (the loan term), with no error.
- **The old financing page** `/quote/{id}/financing` still works on Dev (Save → details, "Financing saved") and its
  financing prefills the modal.
- Records made by AP-2499 on Dev: quotes 6533–6544 (clients `client.stage.2499001`–`2499012@yopmail.com`); creditor
  quotes (no contract) on 6539 and 6541, a GAP quote (no contract) on 6540. No Chubb contract created.
- **Dev, 2026-11-15 (AP-2499 s4 re-run, quotes 6710 and 6711):** a financing saved on `/quote/{id}/financing` with
  Date of birth **empty** is accepted ("Financing saved"), but from then on every financing form for that quote —
  `/quote/{id}/financing`, `/quote/{id}/insurance`, and the GAP / creditors modals after **Edit** — shows Date of birth
  = **today's date** (server-rendered `value`, e.g. 2026-11-15). The Financing card never shows the date of birth. So a
  financing without a date of birth cannot be kept on this build (AP2499_005 FAIL, AP2499_009 BLOCKED). The Financing
  block in both modals is still folded behind **Edit** (AP-2526). The new-quote client form's consent box now reads
  "I confirm that I have provided a copy of FORM-L25, …" (plus an optional "Send a copy of the privacy policy to the
  client's email address"), and its Save lands on `/quote/{id}/details`, not the vehicle step.

### On Dev (v2dev) — the GAP and creditor Generate Contract pages after AP-2504, and the co-applicant modal, mapped 2026-11-03 (AP-2504 s4)

Dev facts only; staging not checked. Dealer 1380, vehicle 915. Source:
`qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2504_2026-11-03.md`.

- **Where the action is:** `/quote/{id}/details` → "Summary of products" → **Gap Insurance** (or **Creditors insurance**) row →
  **⋯** dropdown: Edit · **Generate Contract** · Delete. The links are plain `a.dropdown-item` (no `target`, no modal toggle):
  GAP `/quote/{id}/insurance/create-contract/gap`, creditor `/quote/{id}/insurance/create-contract`. Both open as a **full page
  in the same tab** (HTTP 200 also when typed directly).
- **Page layout (both):** H1 "GAP insurance" / "Creditor Insurance", "Back" → `/quote/{id}/details`. One form
  `insurance_chubb_contract[...]` with **`novalidate`** (POST to the same URL). Left column (`col-md-7`): H4 **"Vehicle
  identification"** — `vehicleVIN`, `vehicleKilometers` (Mileage), `vehicleYear`*, `vehicleMake`* (select), `vehicleModel`*
  (select), `vehiclePrice` (Purchase price = quote vehicle price); H4 **"Owner information"** — `ownerFirstName`*,
  `ownerLastName`*, `ownerDateOfBirth`* (date; from the financing applicant's DOB), `ownerAddress`*, `ownerAddress2`,
  `ownerCity`*, `ownerProvince` (select), `ownerPostalCode`*, `ownerEmail`*, `ownerPhone`* (Home), `ownerWorkPhone`* (Work) —
  every vehicle and owner field is pre-filled and **editable**; H4 **"Co-owner information"** — only when the quote has a
  co-applicant (absent, not empty, otherwise): `coOwnerFirstName`*, `coOwnerLastName`*, `coOwnerDateOfBirth`*, `coOwnerPhone`,
  `coOwnerAddress`, `coOwnerAddress2`, `coOwnerCity`, `coOwnerProvince`, `coOwnerPostalCode`, all pre-filled and editable;
  H4 **"Financing information"** — a read-only definition list (no inputs): Financing company, Creditor address, Net amount
  financed including RDPRM, Payment frequency, Due type, Financing type, Loan term, Residual value, Interest rate. **Payment
  frequency and Financing type print raw codes** (`FREQUENCY_MONTHLY`, `TYPE_FINANCING`) in EN and FR, and several labels stay
  English in FR (AP2504_006 FAIL, 2026-11-03). Right column: H3 **"Program Summary"** — Form, Rate table, Language, Tax exempt
  and the Chubb coverage table (GAP: Gap BORROWER 60 3,094.00$ + 463.33$ tax = 3,557.33$; creditor PM30: Life Decreasing
  BORROWER 60 18.58$ + 1.67$ = 20.25$/m, Equivalent Single Premium 891.31$, Commission (30%) 267.39$), then the red
  **"Generate Contract"** button (PDF icon). No PDF preview, no Financing company picker.
- **Submit:** POST → 302 → `/quote/{id}/details` in ~6 s, flash "Chubb insurance contract created successfully" (same text for
  GAP and creditor). No invoice is created. The row then shows the contract number (GAP `AVPG0000NN`, creditor `AVP000NNN`), a
  PDF icon (`target=_blank`) and the chevron; the ⋯ menu is gone. GAP contracts list at `/gap-insurance-contracts` (columns
  Contract ID · Borrower · Loan · Coverage · Download). **Both PDFs answer HTTP 500 on Dev** (2026-11-03): GAP
  `/quote/{id}/gap/insurance/contract-pdf`, creditor `/quote/{id}/chubb/insurance/contract-pdf`.
- **Blank owner last name:** the browser does not stop it (`novalidate`); the server re-renders the page with "This value should
  not be blank." under the field (`is-invalid`); nothing is created.
- **GAP address on a quote whose GAP contract exists:** redirects to `/quote/{id}/details` with a red flash "Creditor insurance
  already created" (names the wrong product).
- **Co-applicant:** the quote page's Financing card has a "Co-applicant" block ("No applicant") with the link **"Add
  co-applicant"** → `/quote/{id}/financing/co-applicant`, which opens a **modal**: First name*, Last name*, Date of birth*
  (text), Address, Address2, City, Province (select), Postal code, Phone, **Save** (no email). Save → flash "Co-applicant
  saved"; the block shows the name, "Date Of Birth : …" and the address, with a pencil to edit. The quote page shows the
  date of birth one day early (1987-03-20 → "Thursday, March 19, 1987"); the contract page pre-fills it correctly.
- Records made by AP-2504 on Dev: quotes 6562–6566 (clients `client.stage.2504001/004/007/008/010@yopmail.com`); co-applicant
  Coowner Coapp2504 on 6563; GAP contract **AVPG000064** (quote 6564 — the first GAP contract on Dev); creditor contract
  **AVP000171** (quote 6566). GAP quotes without contract on 6562, 6563, 6565.

### On Dev (v2dev) — the roadside Generate Contract action and the roadside contract list, mapped 2026-11-03 (AP-2505 s4)

Dev facts only; staging not checked. Dealer 1380. Source:
`qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2505_2026-11-03.md`.

- **The AP-2505 change is not visible on Dev (2026-11-03, 05:20–05:27Z).** The Roadside Protection row's ⋯ → **Generate Contract**
  link is still `a.dropdown-item` with `data-toggle="modal" data-target="#myModal"` (href `/quote/{id}/road-side-protection-create-contract`);
  Edit and Delete in the same menu carry the same attributes. Clicking it keeps the URL on `/quote/{id}/details` and opens a modal that
  stays on "Loading..."; the AJAX `GET /quote/{id}/road-side-protection-create-contract` answers **HTTP 500**. Typing the address
  directly also answers 500 (French "Erreur — Désolé, l'application éprouve des difficultés techniques" page, even with `?_locale=en`).
  Seen on six new quotes 6568–6573 (with and without GAP quote, with and without financing) — same symptom as AP-2518. The GAP and
  creditor Generate Contract links on the same quote are plain links (see the AP-2504 section above).
- **Roadside product without financing:** the roadside modal does not ask for a financing; a product saves on a quote with no
  financing (quote 6570).
- **Roadside product saves on Dev** with Make Toyota / Model Corolla / Year 2022 (VIN pre-filled from the vehicle): Continue lists the
  same 5 tiers as in the AP-2498 section; first tier + Policy Sale price 250 → **Save** → flash "The Roadside protection coverage has
  been saved successfully", row "CA$250.00" with ⋯ (Edit · Generate Contract · Delete), no contract (AP-2508 not hit).
- **Dealer roadside contract list** `/road-side-protection-contracts` (heading "Road side protection contracts"): columns Autoshield
  contract ID · VIN · Client · Phone · Price · Actions ("Details"). On Dev it holds only **2698** and **2697** (VIN 1FAHP35NX8W239204,
  vehicle 915); both show Price "25,000.00 $". No pagination shown.
- **Invoice list** `/invoice`: newest invoice on 2026-11-03 05:25Z = **944** (warranty APOP01-847).
- Records made by AP-2505 on Dev: vehicles 1130–1135 (VINs 2T1BURHE0NC505001/002/006/007/008/009), quotes 6568–6573 (clients
  `client.stage.2505001/002/006/007/008/009@yopmail.com`, Roadside Owner2505-NNN); roadside products (CA$250.00, no contract) on all six;
  financing on all but 6570; GAP quote (no contract) on 6568. No roadside contract, no invoice created.

### On Dev (v2dev) — the roadside contract page after AP-2505 was redeployed, mapped 2026-11-07 (AP-2505 s4 re-test)

Dev facts only; staging not checked. Dealer 1380. Supersedes the "AP-2505 change is not visible on Dev" bullet of the
2026-11-03 section above for the current Dev build. Source:
`qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2505_2026-11-07.md`.

- **Action:** Roadside Protection row ⋯ → **Generate Contract** is now a plain `a.dropdown-item small` link to
  `/quote/{id}/road-side-protection-create-contract` (no modal toggle, no `target`); Edit and Delete still open `#myModal`.
  It opens in the **same tab** as a full page, **HTTP 200** (quotes 6593, 6595–6599, and the older 6568, 6570). AP-2518's
  500 / "Loading..." symptom no longer reproduces. The action is offered with or without a GAP quote and without financing.
- **Page:** H1 "Road Side protection program", "Back" → `/quote/{id}/details`. Form `quote_auto_shield_create_contract`
  (POST to the same URL; inputs carry `required` but the button posts without browser validation). Left `col-md-7`:
  H4 **"Vehicle identification"** — collapsed summary "{Make} · {Model} · {Year} · {VIN} · CA${price}", a "Vehicle details"
  toggle expands Mileage, Year, Make, Model, Cylinders, Engine size (+unit), Fuel type, Designation, Purchase price,
  Transmission, Condition, Turbo/4x4/AWD and the VIN input (`vehicleVIN`); H4 **"Owner identification"** — First name*,
  Last name*, Address*, Address 2, City*, Province* (select), Postal code*, Email*, Home phone* (no Work phone), Drivers
  license, Tax exemption band — all pre-filled from the client and editable. Right `col-md-5`: H4 **"Product Summary"**
  (there is no "Program Summary" and no "Financing information" heading) — Road Side Protection Option (tier text), Delivery
  date, Purchase date (both = quote delivery date), Policy Sale price* (250.00), Purchase type (select CASH / FINANCE / LEASE /
  LINE OF CREDIT, defaults to **CASH** even on a financed quote), Financed amount (= financing base amount, e.g. 25000.00),
  Interest rate (6.9900), Financing company (select, **"Choose"** — its list is Desjardins / BMO / Banque Scotia …, not the
  quote financing list, so AutoCapital Canada cannot be shown), Stock number* (empty), In service date* (empty, hint "The date
  must be the same year as the vehicle's year."); then the red **"Generate Contract"** button. Hidden `selectedTier` radios
  (the saved tier checked). Every financing control is editable (AP2505_005 FAIL, 2026-11-07).
- **No financing on the quote:** Financed amount and Interest rate empty, Financing company "Choose", Purchase type CASH;
  the button stays enabled (AP2505_006).
- **Submit with the pre-filled values:** `POST … => 200`, the page comes back with "This value should not be blank." under
  **Stock number** and **In service date**; nothing is created. An emptied Last name gets the same message
  under the field; the other values are kept (AP2505_009). No roadside contract has been created on Dev from this page yet.
- **Dev, 2026-11-07 (AP-2505 re-run after review R3 round 1):** with Stock number filled (`STK2505007`, `STK2505008`) and
  In service date `2022-06-01` (a gijgo datepicker text field, `yyyy-mm-dd`, typed directly), the submit goes through the
  form check: `POST /quote/{id}/road-side-protection-create-contract => 302` → `/quote/{id}/details` (about 10 s) with the red
  flash "One or more validation errors occurred.The phone number is invalid. Please ensure it follows the format:
  ###-###-####." — the page pre-fills Home phone from the client as `5145550501` (no dashes) and the contract is refused.
  No contract, no invoice (quotes 6597, 6599). The two existing contracts on the list (2697, 2698) carry phones as
  `092-921-5333`. Whether a dashed phone then creates the contract is not yet known on Dev.
- **Dev, 2026-11-07 (AP-2505 re-run after review R3 round 2):** with Home phone typed as `514-555-0501` (plus Stock number
  `STK2505007`, In service date `2022-06-01`), one Generate Contract click on quote 6597 lands on `/quote/6597/details` after
  about 20 s with the green alert "The Roadside protection coverage has been saved successfully" and creates AutoShield
  contract **2782** (App Number RHTWQ-2782, status OPEN_SUBMITTED, 12 months). Afterwards: the Roadside row shows
  "Contract #2782" (link `/quote/6597/auto-shield-contract/2782`) and a download icon
  (`/quote/6597/road-side-protection-contract-download`), no ⋯; the dealer list `/road-side-protection-contracts` gains a row
  (id, VIN, client, phone `514-555-0501`, price `250.00 $`, Details); **no invoice** is created (top invoice stays 944); the
  client's Home phone on the quote is saved back as `514-555-0501`. The details page matches the staging description (Contract
  ID, App Number, Status Code, dates, client/vehicle sub-fields, en/fr links via `/auto-shield-contract-pdf?pdfLink=…`, plus
  an embedded PDF frame); en PDF 7 pages, fr PDF 5 pages. Typing `/quote/{id}/road-side-protection-create-contract` for a quote
  that has its contract → `302` to `/quote/{id}/auto-shield-contract/{contractId}`, no message. A refused submit still saves
  Stock number / In service date to the quote (shown again on reopening the page).
- Records made by the AP-2505 re-test on Dev (2026-11-07): vehicles 1148–1154 and quotes 6593–6599 (clients
  `client.stage.2505001/002/006/007/008/009@yopmail.com`; vehicle 1149 / quote 6594 is a stray build with "undefined" in its
  VIN, email and last name); roadside products (CA$250.00, no contract) on all seven; GAP quote (no contract) on 6593; no
  financing on 6596. The inventory form accepted VINs already used by vehicles 1130–1135 (no duplicate-VIN refusal).

### On Dev (v2dev) — the roadside contract page at the AP-2518 re-test, mapped 2026-11-19 (AP-2518 s4)

Dev facts only; staging not checked. Dealer 1380. Adds to (does not replace) the 2026-11-07 section above. Source:
`qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2518_2026-11-19.md`.

- **No HTTP 500.** `GET /quote/{id}/road-side-protection-create-contract` answered 200 from the ⋯ link and from a typed
  address (with `?_locale=en`) on new quotes 6856, 6857 and on the older quote 6479 (one of the quotes in the AP-2518 report).
- **Layout now (recorded, not judged):** left card "Owner information" (was "Owner identification"); right column a
  "Vehicle identification" card ("{Make} · {Model} · {Year} · {VIN} · CA${price}"), then **"Program Summary"** (Road Side
  Protection Option, Delivery date, Purchase date, Policy Sale price, Purchase type CASH, Financed amount, Interest rate,
  Financing company, Stock number, In service date with the year hint) and a "Financing information" group; red
  "Generate Contract" button. Home phone now pre-fills in the dashed form (`514-555-0518`).
- **Submit:** Stock number + In service date (`yyyy-mm-dd`, same year as the vehicle) filled → `POST … => 302` →
  `/quote/{id}/details` (about 20–30 s), green "The Roadside protection coverage has been saved successfully", row
  "Contract #N". A VIN that already has contracts (1FAHP35NX8W239204: 2697, 2698) still gets a new one (2793) — no refusal.
- **Add-roadside modal:** on vehicle 915 Make/Model start on "Choose" (VIN, Year pre-filled) although products are listed;
  pick Make on the hidden native `quote_auto_shield_make_model[vehicleMake]` select, then Model, then Continue. Saving on a
  VIN with contracts shows the warning "There’s already a contract created for the same VIN. Contract #2697, 2698" (three
  times) above the success flash.
- Records: see the execution log (quotes 6856, 6857; vehicle 1370; contracts 2793, 2794).

### On Dev (v2dev) — the roadside contract page at the AP-2553 re-test, mapped 2026-11-19 (AP-2553 s4)

Dev facts only; staging not checked. Dealer 1380. Adds to (does not replace) the AP-2518 section above. Source:
`qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2553_2026-11-19.md`.

- **Section headings (2026-11-19):** H1 "Road Side protection program"; H4 "Owner information" (never "Owner identification");
  H4 "Financing information" (only when the quote has a financing); H4 "Vehicle identification"; H3 **"Program Summary"**
  (not "Product Summary"); red full-width "Generate Contract" button (`rgb(219, 0, 29)`) under the right column.
- **Columns:** left = Owner information, then Financing information; right = Vehicle identification, then Program Summary.
- **"Financing information" card:** collapsed resume line "{lender} · CA${amount} · {term} months · {rate}% · CA${payment} {frequency}"
  with a "Financing details" toggle; expanded it is read-only text (Financing company, Creditor address, Net amount financed
  including RDPRM, Payment frequency, Payment per period, Due type, Financing type, Loan term, Residual value, Interest rate).
  Shown on a quote with a financing whether or not it has a GAP quote (observed 2026-11-19 on quotes 6874 and 6875; whether
  it should show without GAP/Creditor insurance is open — AP-2546 vs AP-2559). On a quote with **no financing** there is no card, only
  a bare empty legend "Financing information" (fieldset, marked required, no fields) at the bottom left of the page.
- **Program Summary** still carries Purchase type (defaults CASH even with a financing), Financed amount, Interest rate and a
  Financing company select (3 lenders, starts on "Choose") — the AP-2554 area.
- A roadside-only quote with no financing opens the page at HTTP 200 with no refusal.
- Records: vehicles 1375–1377, quotes 6874–6876 (see the execution log); no contract created.

### On Dev (v2dev) — creditor insurance quote after the AP-2410 fix, mapped 2026-11-08 (AP-2410 s4)

Dev facts only; staging not checked. Dealer 1380, vehicle 915, quote 6696. Source:
`qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2410_2026-11-08.md`.

- **The financing card updates at once** after the "Add a financing" modal's Save (flash "Financing saved"); it shows
  Type, Financed amount, Residual, Term, Interest rate, Payment amount — **not** the date of birth (that is only in the
  financing form, e.g. on `/quote/{id}/insurance` → Edit).
- **Get Quote** on `/quote/{id}/insurance` (opened as a page) → `/quote/{id}/details` with "Chubb insurance quote saved
  successfully"; no HTTP 400 seen for PM30 or PM50, English or Français, Tax exempt No or Yes, with borrower-only coverage
  (AP2410_001–004 first run) and — after a co-applicant was added — with Critical illness for **Co borrower** and Disability
  for **Both** (AP2410_004 re-run 2026-11-08T03:54Z: saved, CA$150.92 /m, no "years old" text). AP-2410 run 2026-11-08,
  pending review.
- **Co-applicant changes the "For" options:** without a co-applicant every "For" drop-down offers Borrower only; after
  **Add co-applicant** (modal; First name, Last name, Date of birth* — a `type=date` input; Address, Address2, City,
  Province, Postal code, Phone optional) → flash "Co-applicant saved", every "For" offers Borrower, Co borrower and Both.
  The block then shows the name, "Date Of Birth : Saturday, April 9, 1988" for 1988-04-10 entered (one day early, known), and
  an email `ken@nekken.ca` and phone `514-690-6330` that were not typed (quote 6696, co-applicant Coapp Retest2410). These are the email and phone of another client record on Dev (contract APOP01-836; the AP-2377 sample customer), not the dealer's.
- **Where the coverage is shown:** the Creditors insurance row has a chevron (`data-target="#chubbDetails"`) whose details list
  Form, Rate table, Language, Tax exempt and a Coverage table (Coverage Type, Coverage, Term Months, Monthly Premium, Tax,
  Monthly Total) with Equivalent Single Premium and Commission. The reopened `/quote/{id}/insurance` page **and** the row ⋯ →
  Edit modal show **no** Coverage table on this build (the AP-2499 mapping of 2026-11-02 said the modal did).
- **The reopened form does not restore the saved Form (rate table):** no `formCompound` option is `selected`, so a saved PM50
  quote reopens showing "Monthly Premium PM30". Language, Tax exempt and coverages are restored.
- **Changing Form clears the Life type** (term and For kept).
- **Coverage options (quote page):** Life = Decreasing (DECREASING_ACC "Decreasing Acc." listed but hidden); Critical illness =
  Decreasing; Disability visible = 30 Day Retro, 30 Day Elim, 30 Day Elim 12M (nine more hidden); every "For" = **Borrower
  only** when the financing has no co-applicant. No "Residual Value Coverage". Form labels: "Monthly Premium PM30" /
  "Monthly Premium PM50" (values `GC6201MQ:PM30` / `GC6201MQ:PM50`); no RT option.
- **Tax exempt Yes** still shows a Tax amount on each coverage row (e.g. 16.25$ + 1.46$).
- Premiums seen (financing 25,000 / 12 months, Life Decreasing Borrower 12): PM30 English 15.74$/m; PM50 Français 21.78$/m;
  PM30 Tax exempt Yes with Life + Critical illness + Disability 30D_RETRO = 96.54$/m (all Borrower, no co-applicant);
  with co-applicant: Life Borrower 16.60$, Critical illness Co borrower 16.60$, Disability 30D_RETRO Both 117.72$ =
  150.92$/m (Equivalent Single Premium 1,455.31$, Commission (30%) 436.59$).

### On Dev (v2dev) — Generate Contract requires a Financing company, mapped 2026-11-15 (AP-2374 s4)

- Extended warranty row ⋯ → **Generate Contract** (`/quote/{id}/warranty/generate-contract`, heading
  "Extended Warranty Contract"): the Product Summary has a **Financing company** select
  (`#warranty_finalize_financingInformation_financingCompany`, "Choose" by default). On 2026-11-15 a submit
  with it empty was refused with "This value should not be blank."; choosing "Avantage Plus Testing" let the
  contract save (flash "Invoice #955 ($1000.00) is created", contract `26df1-851` on quote 6708). On
  2026-11-01 the same page saved without it. The ⋯ menu is a `[data-toggle=dropdown]` in the Extended
  warranty row; the top-bar "Generate Contract" link goes to `/quote/{id}/checkout` instead.

### On Dev (v2dev) — quote list Contracts column, product modals and per-product contract pages, mapped 2026-11-19 (AP-2494 s4)

Environment: Dev. Seen on vehicle 915 (Ford Focus 2008, VIN `1FAHP35NX8W239204`), quotes 6898–6905.

- **Roadside add modal:** on vehicle 915 the red **+** of "Roadside Protection" opens straight on "Product info"
  (5 tiers, first "Protection Hasards PNEU + ROUE | Standard | 12 months | 200$") and "Policy Sale price" —
  there is no Make / Model / Year step any more. Save shows a warning listing every AutoShield contract on the
  VIN (on 2026-11-19: "#2697, 2698, 2793, 2795, 2797, 2799, 2801, 2803") and the green saved flash.
  *Current on Dev (2026-11-19, AP-2494 s5 note):* this bullet supersedes the "Add-roadside modal" bullet of the
  AP-2518 section above (Make/Model on "Choose"). That one was seen at 04:21–04:29Z, this one later at
  06:10–06:27Z on the same vehicle 915. If the Make/Model step appears again, pick Make, Model, Continue.
- **Roadside contract page** `/quote/{id}/road-side-protection-create-contract`: HTTP 200 from the row's
  ⋯ → Generate Contract; Financing company may stay "Choose" with Purchase type CASH; Stock number and an
  In service date in the vehicle's year are enough. POST 302 after about 8 s → "Contract #NNNN". The contract
  page `/quote/{id}/auto-shield-contract/{id}` shows "App Number: RHTWQ-{id}", status OPEN_SUBMITTED, and its
  documents sit in the AutoShield storage container `autoshieldcontarinertest`.
- **Permaplate (Esthetic protection):** after the contract is generated the dealer quote row shows the
  contract number itself (link `/quote/{id}/permaplate-contract`, e.g. `PNA-0000000030`) and a download icon.
- **Warranty contract page** shows a yellow note "The delivery date has passed the acceptable timeframe.
  Please update the delivery data and the warranty start date" even on a quote created the same day; the
  submit still works (contract `26df1-852`, invoice #958).
- **Quotes list Contracts column:** each generated contract is one `<li>` of plain text in a `<ul>` (warranty
  `26df1-…`, roadside id, `AVP…`, `AVPG…`, `PNA-…`), one per line, no link; a quote with none has an empty cell;
  a product saved without a contract adds nothing. A saved sale (`Sale #…`) is **not** listed (open bug AP-2517).
- **Search:** a GET keeps the keyword in page links (`?quote_search[keyword]=…&page=N`); the VIN search for
  `1FAHP35NX8W239204` listed 174 quotes (18 pages) in any letter case; the archived tab searches only archived
  quotes; an empty submit restores the full list; no clear control.
- On a new quote every product row, Esthetic protection included, reads "- None Selected -".

### On Dev (v2dev) — the Permaplate contract page and contract view at the AP-2428 re-run, mapped 2026-11-23 (AP-2428 s4)

Environment: Dev. Vehicle 915, dealer 1380, quotes 6914–6919. Dev facts only; staging not checked.

- **Owner card** (H4 still "Owner identification", AP-2555): fields First name*, Last name*, **Company** (prefilled with the
  client's company — AP-2513 no longer reproduces), Address*, City*, **Province*** (drop-down, client's province selected —
  AP-2514 no longer reproduces; "Nanavut" spelling, AP-2490), Postal code*, Email, **Home phone**, **Work phone** (client home
  → Home phone, work → Work phone).
- **Product Summary** (H3): Program Term, Start Date (= delivery date), End date (start + term), Financing company (required),
  Selected protection products as a `<ul>` bullet list, "Total CA$N" — still no Cost Price / retail / tax lines. Changing the
  owner Province does not change any amount.
- **Quote page header "Generate Contract"** (→ `/quote/{id}/checkout`) is shown while the quote has a product without a
  contract and disappears once the Permaplate contract exists.
- **`/quote/new/client?fromVehicleId=915`** pre-fills the quote vehicle step with Delivered at = today and Price 20000.
- **Contract view** `/quote/{id}/permaplate-contract` (the contract-number link): H1 "Esthetic protection contract", "Cancel"
  (`/quote/{id}/permaplate-contract/cancel`, modal), tab "Details", buttons "Quote" and "Open PDF in new tab", and an
  `<embed>` of `/quote/{id}/permaplate-contract-download` — **no owner, vehicle or amount fields**. The download still answers
  HTTP 500 (AP-2512), so nothing on Dev shows a contract's stored owner address.
- **Edited owner address is written back to the client:** after generating with Address changed on the contract page, the
  quote's Client card and `/quote/{id}/client` show the new address (AP-2545 behaviour; Q-006's 2026-11-02 note is stale).
- **Back after Generate Contract:** the browser Back button from the post-submit details page shows the details page again
  (no form, no re-send prompt).
- Records made by AP-2428 on Dev, 2026-11-23: quotes 6914 (PNA-0000000031, invoice 968), 6915 (no product), 6916 (product,
  no contract), 6917 (PNA-0000000032, invoice 969), 6918 (PNA-0000000033, invoice 970), 6919 (PNA-0000000034, invoice 971);
  invoices $258.69 each. Option 20 Dealer Cost changed and restored to 80.00.

### On Dev (v2dev) — the GAP and creditor Generate Contract pages re-mapped, 2026-11-23 (AP-2504 s4)

Supersedes the card layout of the 2026-11-03 Dev entry above for both pages; routes, submit and post-submit behaviour are unchanged.

- **Routes and entry:** the Gap Insurance and Creditors insurance rows still offer "⋯" → Edit · Generate Contract · Delete; "Generate Contract" opens `/quote/{id}/insurance/create-contract/gap` (H1 "GAP insurance") and `/quote/{id}/insurance/create-contract` (H1 "Creditor Insurance") in the same tab. The quote header "Generate Contract" links to `/quote/{id}/checkout` (a separate route).
- **Layout at 1280 × 800:** left column — "Vehicle identification" (collapsed: one line "Make · Model · Year · VIN · price"; chevron button with accessible name "Vehicle details" reveals a read-only list Kilometers, Year, Make, Model, Delivery date, Cylinders, Engine size, Engine size unit, Fuel type, Designation, Purchase price, Transmission, Condition, Turbo engine, 4x4, All Wheel Drive, and a **VIN text input** — the only vehicle input), "Owner identification" (inline inputs: First name*, Last name*, Company, Distributor name, Address*, Address 2, City*, Province*, Postal code*, Email*, Home phone*, Work phone*, Indian status certificate, Drivers license, Date of birth*), "Co-owner information" only with a co-applicant (inline inputs: First name, Last name, Date of birth, Address, Address 2, City, Province, Postal code, Phone). Right column — "Financing information" (collapsed one-line summary "Company · amount · months · rate · payment frequency"; chevron "Financing details" reveals a read-only list Financing company, Creditor address, Net amount financed including RDPRM, Payment frequency, Payment per period, Due type, Financing type, Loan term, Residual value, Interest rate — plain words "Monthly" / "Financing", no raw codes), then "Program Summary", then the "Generate Contract" button. On 2026-11-03 "Financing information" was in the left column and the owner card was "Owner information".
- **Validation:** an emptied owner Last name keeps the page at its address and shows "This value should not be blank." at the field with a red count badge on the "Owner identification" card.
- **After submit:** lands on `/quote/{id}/details` with "Chubb insurance contract created successfully"; the owner values typed on the page (e.g. Work phone) are saved to the quote's client. No invoice. Contract PDFs `/quote/{id}/gap/insurance/contract-pdf` and `/quote/{id}/chubb/insurance/contract-pdf` still return HTTP 500 (AP-2539). The GAP address on a quote with a GAP contract redirects to the details with "Creditor insurance already created" (AP-2540).
- Records made by AP-2504 on Dev on 2026-11-23: quotes 6920–6924 (clients `client.stage.2504001/004/007/008/010.1123@yopmail.com`); co-applicant Coowner Coapp2504 on 6921; GAP contract **AVPG000087** (quote 6922); creditor contract **AVP000194** (quote 6924). GAP quotes without contract on 6920, 6921, 6923.

### On Dev (v2dev) — cancelling an Esthetic protection contract from the dealer portal, mapped 2026-11-23 (AP-2535 s4)

Dev facts only; staging not checked. Dealer 1380, vehicle 915, quotes 6925–6934. Source:
`qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2535_2026-11-23.md`.

- **Quote row link:** the contract number `PNA-…` is a red link (rgb(219,0,29)) with a `fal fa-external-link` icon to
  `/quote/{id}/permaplate-contract`, opened in the same tab; the download icon beside it opens the PDF (`target=_blank`).
- **Contract page** `/quote/{id}/permaplate-contract`: H1 "Esthetic protection contract", red "Cancel" at the top right
  (`/quote/{id}/permaplate-contract/cancel`), tab "Details", red "Quote" (→ `/quote/{id}/details`) and "Open PDF in new tab"
  (`target=_blank`), `<embed>` of the PDF (still HTTP 500, AP-2512). No contract number on the page.
- **Cancel modal** (loaded in place, URL unchanged): title "Cancel contract", label "Please provide a reason for
  cancellation*", select `form[cancelReason]` (bootstrap-select) with exactly: Vehicle not delivered
  (`CANCEL_REASON_VEHICLE_NOT_DELIVERED`, pre-selected) · Warranty refused by the vehicle owner · Warranty refused by the
  creditor or financial institution · Warranty created in error · Warranty is a test and not valid for sale. No empty choice,
  no close icon, no second button; **Escape** closes it without saving. Red "Save" posts to `/quote/{id}/permaplate-contract/cancel`.
- **After Save:** back on the contract page with flash "The Esthetic protection contract is cancelled successfully" and a
  yellow banner "Cancelled - <reason> (<Mon D, YYYY>)"; "Cancel" is removed. Quote row: `fal fa-minus-circle text-danger` icon +
  "Cancelled" under the product line (the same markup as a cancelled extended warranty, e.g. quote 6911); link and PDF icon
  stay; "Download all documents" disappears when this was the quote's only contract; Subtotal still counts the amount.
  The Admin contract page `/admin/permaplate-contract/{n}` shows no cancel data; reason and date are shown only on the dealer
  contract page; the cancelling user is shown nowhere.
- **Stale "Cancel"** (page opened before the cancel): GET `…/cancel` → 302 → the contract page, drawn inside the modal with
  its banner and no Save — no second cancel.
- **Paid contract** (invoice paid in full through Admin "Add payment"): the contract page offers **no "Cancel"** and no message.
- **No contract yet:** `/quote/{id}/permaplate-contract` answers HTTP 404 ("Page non trouvée", French even with `?_locale=en`).
- **Session language** is shared by the Dealer and Admin portals: `?_locale=…` on one switches the other.
- Records made by AP-2535 on Dev, 2026-11-23: quotes 6925–6934 (clients `client.stage.2535001`–`2535010@yopmail.com`);
  contracts PNA-0000000035 (6925) to PNA-0000000043 (6934), none on 6933 (product only). **Cancelled:** PNA-0000000040 (6930),
  -41 (6931), -42 (6932). PNA-0000000043 (6934) is paid. Do not reuse these for another ticket.
- *Added 2026-11-23 (AP-2535 R3 F-3), Dev:* the Admin contract page `/admin/permaplate-contract/{n}` embeds the contract PDF and it
  **renders** there (`permaplate-40.pdf`, 5 pages, for PNA-0000000040), while the dealer address
  `/quote/{id}/permaplate-contract-download` answers HTTP 500 for the same contract (AP-2512).

### On Dev (v2dev) — the roadside contract page "Cancel" modal and wrong addresses, mapped 2026-11-23 (AP-2543 s4)

Dev facts only; staging not checked. Dealer 1380, vehicle 915, quotes 6942 and 6944–6948. Adds to (does not replace) the
AP-2505, AP-2518 and AP-2494 sections above. Source:
`qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2543_2026-11-23.md`.

- **Quote row link:** "Contract #N" is a red link (rgb(219,0,29)) with a `fal fa-external-link` icon to
  `/quote/{id}/auto-shield-contract/{N}`, no `target` (same tab); the row shows no status.
- **Contract page** `/quote/{id}/auto-shield-contract/{N}`: H1 "Roadside protection contract"; top buttons "Back"
  (→ `/quote/{id}/details`), red **"Cancel"** (`a.btn.btn-primary`, href `/quote/{id}/auto-shield-contract/{N}/cancel`,
  `data-toggle="modal" data-target="#myModal"`), "en" and "fr" PDF links. Below: "Contract ID", an embedded PDF iframe, then
  the AutoShield field list incl. **"Status Code"** (OPEN_SUBMITTED for every contract on the dealer list, 2026-11-23). No
  "Details" tab, no "Quote" or "Open PDF in new tab" button.
- **"Cancel" modal** (GET `…/{N}/cancel` loaded into `#myModal`, URL unchanged): H1 "Cancel contract", label "Are you sure you
  want to cancel this contract?", red **"Submit"** (`button#form_save`, POSTs `form` to `/quote/{id}/auto-shield-contract/{N}/cancel`)
  and **"No"** (link, `data-dismiss="modal"`). No reason field. "No", **Escape** and a click on the backdrop each close it
  without any POST. **"Submit" not yet pressed on Dev** (AP-2543 Q-001 — keep it that way until Q-001 is settled).
- **Wrong addresses:** a contract id under another quote of the same dealer, and an unknown contract id, both answer
  **HTTP 404** "Page non trouvée — Désolé, la page recherchée est introuvable" (French even with `?_locale=en`), no redirect.
- **Dealer list** `/road-side-protection-contracts` is paginated (10 per page; 19 contracts on 2026-11-23, 2 pages, `?page=2`).
- **Add-roadside modal on vehicle 915:** opens straight on "Product info" (no Make/Model step), as in the AP-2494 note.
  Generate Contract took 6–7 s (POST 302 → `/quote/{id}/details`).
- Records made by AP-2543 on Dev, 2026-11-23: quotes 6942, 6944, 6945, 6946, 6947, 6948 (clients
  `client.stage.2543001/002/005/003/003b/009.{HHMMSS}@yopmail.com`); **open** AutoShield contracts 2822 (6942), 2823 (6944),
  2824 (6945), 2825 (6946), 2826 (6948); 6947 has a product only. None voided. Do not void them for another ticket.

### On Dev (v2dev) — the vehicle card on all five Generate Contract pages and the AP-2544 saves, mapped 2026-11-23 (AP-2544 s4)

Dev facts only; staging not checked. Dealer 1380, vehicles 1401–1414, quotes 6949–6964. Adds to (does not replace) the
AP-2503, AP-2504, AP-2518 and AP-2553 sections above. Source:
`qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2544_2026-11-23.md`.

- **Vehicle card, all five pages:** H4 **"Vehicle identification"** (never "Vehicle information"), collapsed on load with a
  chevron button "Vehicle details" and a summary line "Make · Model · Year · VIN · CA$price". Expanded: every value is read-only
  text (no select, no tick-box) and **VIN is the only input**. The price is the **quote's** vehicle price (CA$22,000 when the
  inventory price is CA$18,000) on all five pages — Esthetic included (AP-2556 not seen on 2026-11-23).
  Labels: Kilometers ("Odometer at delivery" on Esthetic, "Mileage" on Roadside), price "Vehicle Price" (warranty, Esthetic) /
  "Purchase price" (GAP, creditor, roadside). Extras: Delivery date (warranty, Esthetic, GAP, creditor), Diesel and Injection
  (Esthetic).
- **Column:** warranty, Esthetic, GAP and creditor — left column, above the owner card. Roadside — **right** column above H3
  "Program Summary"; the owner card ("Owner information") is alone on the left.
- **In service date:** **no input** on the warranty, Esthetic, GAP and creditor pages (2026-11-23). Roadside — input
  `quote_auto_shield_create_contract[inServiceDate]` in "Program Summary" only (empty on load, hint "The date must be the same
  year as the vehicle's year."); Delivery date and Purchase date inputs are also in "Program Summary", both pre-filled with the
  quote delivery date.
- **Validation:** a blank VIN comes back at the same address with "ERROR This value should not be blank." under the VIN inside
  the vehicle card and a red count on that card (Esthetic, roadside). A blank roadside In service date: same message under the
  date in "Program Summary". No contract is created by a refused submit.
- **VIN save:** a VIN changed on the warranty or roadside page is written onto the inventory vehicle (`/vehicle/{id}/details`
  heading changes; the Quotes tab still lists the quote) and shows on a new quote built from that vehicle. A VIN that another
  inventory vehicle already holds is accepted on the Esthetic page and copied onto this vehicle — two vehicles then share it;
  the other vehicle is unchanged.
- **Roadside delivery date:** a Delivery date typed as 2026-11-10 was saved on the quote vehicle as **2026-11-09** (quote 6961,
  AP2544_012 FAIL). The typed Purchase date is shown nowhere afterwards; the AutoShield contract page lists no purchase or
  delivery date.
- **Roadside add modal on a new 2022 Corolla:** opens on the Make/Model step (pick Toyota on the native select, then Corolla,
  Continue) — unlike vehicle 915, which opens on "Product info".
- **Dealer invoice list:** `/invoice/all` lists each Esthetic and warranty invoice (Esthetic "$80" flash = "$91.98" with tax).

### On Dev (v2dev) — the owner card on all five Generate Contract pages and the client update, mapped 2026-11-23 (AP-2545 s4)

Dev facts only; staging not checked. Dealer 1380, vehicle 915, quotes 6965–6976. Adds to (does not replace) the AP-2503,
AP-2504, AP-2505, AP-2428 and AP-2544 sections above. Source:
`qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2545_2026-11-23.md`.

- **Client form** `/quote/{id}/client` (reference): Email*, First name*, Last name*, "Secondary owner or company", Distributor name,
  Address*, Address2, City*, Province* (select, 14 options ending "Nanavut"), Postal code*, Tel home*, Tel work*, Indian status
  certificate, Drivers license, FORM-L25 checkbox*, "Send a copy of the privacy policy to the client's email address" checkbox.
  **The privacy-policy box is stored** (reads ticked after save and after every generation).
- **Owner card per page (2026-11-23):** warranty — H4 "Owner identification"; First name, Last name, Company, Address, Address 2, City,
  Province (select), Postal code, Email, Home phone, Work phone, Indian status certificate, Drivers license; **no Distributor name**.
  Esthetic — "Owner identification"; First name, Last name, Company, Address, City, Province (select), Postal code, Email, Home phone,
  Work phone (Email and phones not marked required); **no Address 2, no Distributor name**, no ISC/DL. GAP and creditor —
  "Owner identification"; all client inputs incl. Distributor name and Address 2, plus ISC, DL and a required **Date of birth**
  (date input, pre-filled from the financing applicant). Roadside — **"Owner information"**; First name, Last name, Address,
  Address 2, City, Province (select), Postal code, Email, Home phone, Drivers license, **Tax exemption band**; **no Company, no
  Distributor name, no Work phone**. No page shows either checkbox. Every shown input is pre-filled from the client and editable.
- **Client update:** a successful Generate Contract on any of the five pages writes every owner value edited on the card to the
  quote's client (Last name, Company, Address, City, Province, Postal code, Work phone checked); values not on the card (Address2 on
  Esthetic, Company/Work phone on roadside) and ISC, DL and both checkboxes are left unchanged. A second product's page then pre-fills
  the updated values (warranty → Esthetic on quote 6976).
- **Refused submit (warranty, emptied Last name):** POST 200, same address, "ERROR This value should not be blank." under Last name and
  a red count "1" on the owner card; the client is not changed.
- **Roadside "+" modal on vehicle 915 (14:41Z):** a VIN/Make/Model/Year block sits above "Product info"; picking the tier and price and
  "Save" was enough. Same-VIN warning now lists 16 contracts (#2697 … #2826).
- Records made by AP-2545 on Dev, 2026-11-23: quotes 6965–6976 (clients `client.stage.2545001`–`2545012@yopmail.com`); contracts
  26df1-861 (6966, invoice #986), PNA-0000000047 (6968, invoice #987), AVPG000092 (6970), AVP000199 (6972), AutoShield 2832 (6974,
  open), 26df1-862 (6976, invoice #988). Do not edit their clients for another ticket.

### On Dev (v2dev) — the "Financing information" card on all five Generate Contract pages, mapped 2026-11-23 (AP-2546 s4)

Dev facts only; staging not checked. Dealer 1380, vehicles 1415–1425, quotes 6977–6987. Adds to (does not replace) the AP-2503,
AP-2504, AP-2544, AP-2545 and AP-2553 sections above. Source:
`qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2546_2026-11-23.md`.

- **Warranty, Esthetic, GAP, creditor (2026-11-23):** H4 **"Financing information"** is the first card of the **right** column
  (above "Product Summary" / "Program Summary") whenever the quote has a financing — **the Esthetic page now has it too**. On load:
  a bold resume "{company} · CA${amount} · {term} months · {rate}% · CA${payment} {frequency}" and the detail block collapsed
  (`.collapse`, ids `warranty_finalize_financingInformation_financing_details`, `permaplate_contract_financingInformation_financing_details`,
  `insurance_chubb_contract_financing_details`). The reveal control is an **icon-only chevron** button (`fal fa-chevron-down`,
  `aria-label` / `title` "Financing details") — **no "More" text** (AP-2546 AC 2 fails). Open: Financing company, Creditor address,
  Net amount financed including RDPRM, Payment frequency, Payment per period, Due type, Financing type, Loan term, Residual value,
  Interest rate — plain words, no raw codes. A second click closes it again. No card at all on a quote without financing (warranty).
- **Refused submit (Esthetic, blank Product Summary Financing company):** POST 200, same address, the card comes back collapsed with
  its values; red count "1" is drawn on **both** "Financing information" and "Product Summary" (the field's form name sits under
  `financingInformation`).
- **Roadside:** left column H4 "Owner information", then H4 **"Financing information"** — the same collapsed resume card with the
  "Financing details" chevron; right column "Vehicle identification" then H3 "Program Summary" with **Purchase type (CASH on a financed
  quote)**, Financed amount (= quote amount), Interest rate (= quote rate) and Financing company (roadside list Desjardins 466 / BMO 469
  / Banque Scotia 479 — **pre-selected from the quote's lender** when the quote lender is on that list; not required, no `*`). All four
  are enabled and editable (AP-2554 area). No financing → amount and rate empty, CASH, "Choose", and only a bare legend "Financing
  information" at the bottom left.
- **Roadside submit:** an empty Financing company is **accepted** (contract created, lenderId empty). A chosen lender is sent to
  AutoShield as **`lenderId` = the roadside option value** (469 for BMO); the contract page's "Vehicle lender" name stays empty and
  "purchaseType" is whatever the page held (CASH by default). The quote's own financing is never changed by the roadside page.
- Records made by AP-2546 on Dev, 2026-11-23: vehicles 1415–1425 (VINs `2T1BURHE0NC546001`–`…546011`), quotes 6977–6987 (clients
  `client.stage.2546001`–`2546011@yopmail.com`), Esthetic contract **PNA-0000000048** (6983, invoice #989), AutoShield **2833** (6985,
  no lender) and **2834** (6986, lender BMO), both open. Do not reuse them for another ticket.

### On Dev (v2dev) — the five Generate Contract pages after AP-2550 (VIN, error counts, summaries, owner editing), mapped 2026-11-23 (AP-2550 s4)

Dev facts only; staging not checked. Dealer 1380, vehicles 1427–1439, quotes 6989–7001. Adds to (does not replace) the AP-2503,
AP-2504, AP-2544, AP-2545 and AP-2546 sections above. Source:
`qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2550_2026-11-23.md`.

- **VIN hidden on all five pages:** the VIN input sits behind the "Vehicle details" chevron of "Vehicle identification" on
  warranty, Esthetic, GAP, creditor and roadside (GAP and creditor too, unlike 2026-11-03). A blank VIN is refused (POST 200, same
  address, "ERROR This value should not be blank.") and the card **comes back open** with the error and a red count "1" — no click
  needed. When the VIN is valid and another card errs, the vehicle card comes back **collapsed** with no count; its summary line
  shows the typed VIN.
- **Counts per card:** each card with errors shows a red badge equal to its own messages (warranty: vehicle 1, owner 2, Product
  Summary 1; GAP: owner 1, co-owner 1). Error-free cards show nothing. Exception: an empty Financing company on a financed
  warranty quote also puts a "1" on the collapsed, message-free "Financing information" card.
- **Summaries:** warranty and Esthetic — H3 "Product Summary"; GAP, creditor, roadside — H3 "Program Summary". Warranty: Program
  Term, Program, Term, Start Date (input), End date, Financing company (select), Sale Price, Cost, Commission. Esthetic: Program Term,
  Start Date (text), End date, Financing company, Selected protection products, Total. GAP/creditor: Form, Rate table, Language,
  Tax exempt and the coverage table (no inputs). Roadside: option, Delivery date and Purchase date (inputs, pre-filled with the quote
  delivery date), Policy Sale price, Purchase type, Financed amount, Interest rate, Financing company, Stock number, In service date.
  The warranty Delivery date is read-only text in the vehicle card.
- **Saves:** a VIN changed on any of the five pages is written to the inventory vehicle (`/vehicle/{id}/details` heading) and the
  quote's vehicle row shows it too; owner Last name / City go to the quote client; a co-owner Last name edited on the GAP or creditor
  page goes to the quote's co-applicant. A refused submit keeps a typed VIN. Make/model are not re-decoded.
- **After a contract exists:** the warranty address still opens the page with an editable owner card and a live "Generate Contract"
  button; Esthetic, GAP and creditor addresses redirect to the quote ("Creditor insurance already created" on GAP and creditor);
  the roadside address redirects to `/quote/{id}/auto-shield-contract/{contractId}`.
- **Warranty page alert:** "The delivery date has passed the acceptable timeframe. Please update the delivery data and the warranty
  start date" showed on every warranty page on 2026-11-23 with a same-day delivery date; contracts were still created.
- **Quote page co-applicant block:** shows "Date Of Birth : Thursday, March 19, 1987", "ken@nekken.ca", "514-690-6330" for a
  co-applicant entered as 1987-03-20 with phone 514-555-0551 (before any contract).

### On Dev (v2dev) — the quote check-out wizard (header "Generate Contract" → one submit), mapped 2026-11-23 (AP-2551 s4)

Dev facts only; staging not checked. Dealer 1380, quotes 7004–7010 (Toyota Corolla 2022, 15000 km). Replaces the 2026-11-15
note above that showed `/quote/{id}/checkout` with only Vehicle and Client cards (that quote had nothing left to contract).

- **Header button:** "Generate Contract" (red `btn btn-primary`) sits between "Back" and "Send compliance documents" and links to
  `/quote/{id}/checkout`. It is shown only while the quote has at least one product without a contract: absent on a quote with no
  product (7005), still shown after one product of three was contracted (7010), gone once every product has a contract.
- **`GET /quote/{id}/checkout` → 302** to the first product step that still needs data, else to the Summary. H1 "Checkout quote
  #{id}", "Back" → details, step bar **Vehicle · Client · Products · Summary**; right column "Summary of products" (each
  product row with an "Edit" pencil to its step; a contracted product shows its contract link and no Edit).
- **Product steps** `/quote/{id}/checkout/product/{warranty|permaplate|roadside}` — one form per step (`checkout_product_save[…]`),
  buttons "Previous" and **"Next"**; Next POSTs to the step address and only saves the step (302 to the next step / Summary,
  flash "Roadside Protection saved"). Errors keep the dealer on the step with a red box listing "Field: message" and
  "ERROR This value should not be blank." under each field; nothing is contracted.
  - warranty: Warranty date start, **Financing company*** (pre-selected from the quote financing; "Choose" when the quote has none);
    hidden vehicle / owner fields carried in the form.
  - permaplate: **Financing company***.
  - roadside: Delivery date, Purchase date, **Policy Sale price***, **Purchase type*** (CASH on a financed quote — AP-2554),
    Financed amount, Interest rate, Financing company (AutoShield lender list, no AutoCapital Canada, not required),
    **Stock number***, **In service date*** ("The date must be the same year as the vehicle's year.").
  - GAP and creditor insurance ask for nothing at check-out.
- **Summary** `/quote/{id}/checkout`: cards Vehicle, Client (and Financing when the quote has one — not shown on 7010), the
  summary, and a full-width red **"Generate Contract"** submit. One click → `POST /quote/{id}/checkout` → 302 →
  `/quote/{id}/details` with "The contracts have been generated successfully" (about 10–30 s with an AutoShield product).
  Contracts made in one submit on quote 7009: warranty `26df1-865`, Esthetic `PNA-0000000050`, AutoShield #2839, GAP
  `AVPG000094`, creditor `AVP000201`; no invoice message. A product contracted before check-out is not contracted again (7010).
- **Warranty number prefix:** contracts on the "Automation Test Program" come out as `26df1-NNN`; the same numbering
  sequence gave `APOP01-863/864` on "Garantie de base AP" earlier the same day.
- **After generation** the header no longer shows "Generate Contract", but `/quote/{id}/checkout` opened by address still shows
  the Summary with every contract number and an **enabled "Generate Contract"** (not clicked — effect unknown).
- AutoShield contracts made from the check-out have PDF links on AutoShield's test storage (`…/autoshieldcontarinertest/…`).

### On Dev (v2dev) — financing card on the check-out wizard Summary, mapped 2026-11-23 (AP-2559 s4)

Dev facts only; staging not checked. Dealer 1380. Seen on three quotes only — quotes 7050–7052 — not a general rule. Source:
`qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2559_2026-11-23.md`.

- **Quote 7050** (financing AutoCapital Canada + Extended warranty, no GAP / Creditor): `/quote/7050/checkout` opened the Summary
  step with cards Vehicle, Client and Summary of products; no financing card on the Summary, Vehicle, Client or warranty step.
- **Quote 7051** (Extended warranty only, no financing): `/quote/7051/checkout` answered 302 to `/checkout/product/warranty`
  (Financing company* empty); no financing card on the warranty, Client or Vehicle step.
- **Quote 7052** (financing + Extended warranty + GAP quote): the Summary showed a card headed **"Financing"** (H3) —
  "AutoCapital Canada - Financing (60 months)", Type Financing, Financed amount 25,000.00$, Residual 0.00$, Term 60,
  Interest rate 6.9900%, Payment amount 494.91$ Monthly. No card headed "Financing information".
- On all three the Summary / quote page showed "Delivery date: Nov 23, 2026" although no delivery date was entered.
- Records: vehicles 1488–1490, quotes 7050–7052 (AP-2559); no contract created.

### On Dev (v2dev) — the check-out Client step and client errors, mapped 2026-11-23 (AP-2560 s4)

Dev facts only; staging not checked. Dealer 1380, quotes 7053–7062. Source: `qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2560_2026-11-23.md`.

- **Entry for a quote built by "Create a quote":** the vehicle has no price, so `/quote/{id}/checkout` 302s to `/checkout/vehicle` with a
  page alert holding a raw key, `vehicle.vehicle.priceThis value should not be blank.` (`vehicle.vehicle.VINThis value should not be blank.`
  when the VIN is empty). The Vehicle step shows only VIN* and Delivery date (pre-filled with today); its "Next" saves but stays there while the
  price is missing. The price is set on `/vehicle/{id}/edit`, which also requires Cylinders and Engine size and refuses to save without a VIN.
- **Client step** `/quote/{id}/checkout/client` (reachable by address even while the Vehicle step is incomplete): card **"Client"** (H3) with the
  form open on the page — `checkout_client[email, firstName, lastName, company, distributorName, address, address2, city, province, postalCode,
  telHome, telWork, indianStatusCertificate, driversLicense]`, 14 inputs, no consent checkbox — and "Previous" / "Next". No add / edit control,
  no modal. Right column "Summary of products". The full client form `/quote/{id}/client` has 16 inputs (the same 14 + FORM-L25 consent + send policy).
- **"Next" with missing values:** `POST /quote/{id}/checkout/client` → 200, one "ERROR This value should not be blank." under each missing field
  inside the Client card (9 when empty: Email, First name, Last name, Address, City, Province, Postal code, Home phone, Work phone). No count badge,
  no page alert, nothing saved. Work phone and Email are both required here and on `/quote/{id}/client`.
- **"Next" with a complete client:** → 302 → `/quote/{id}/checkout` → the next incomplete step (Extended warranty, or Vehicle when the VIN is still
  empty) with the flash **"Client saved"**. The quote's own client is updated (`/details` and `/client` show the same values; consent stays unticked).
  A quote whose client is complete skips the Client step. Postal code `12345` is accepted by both forms.

### On Dev (v2dev) — check-out wizard on vehicle-first quotes, mapped 2026-11-23 batch (AP-2562 s4, run 2026-11-24T02:32–02:43Z UTC)

Dev facts only; staging not checked. Dealer 1380, quotes 7063–7068 (vehicles 1501–1506). Source:
`qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2562_2026-11-23.md`. Seen on these quotes only.

- **"Create a quote" saves a quote with an empty VIN** (7063, 7064, 7068): the vehicle shows "VIN:" empty.
- **A quote with no product** has no header "Generate Contract"; `/quote/{id}/checkout` opened by address goes straight to the
  **Summary** step (cards Vehicle "Edit" → `/checkout/vehicle`, Client "Edit" → `/checkout/client`) with an **enabled "Generate
  Contract"** button even while the VIN and the client are missing (not clicked). After a VIN or client save there, the step's
  "Next" (`POST` → 302) returns to the Summary with the flash "Vehicle saved" / "Client saved".
- **Empty VIN, "Next" on the Vehicle step:** `POST /quote/{id}/checkout/vehicle` → 200, "ERROR This value should not be blank."
  under VIN (the form has `novalidate`), nothing stored. **Empty Email on the Client step:** `POST …/checkout/client` → 200, the
  error under Email only, the other typed values kept in the form, no client stored.
- **Warranty modal on a vehicle-first vehicle** (no mileage): "There are no eligible program for the vehicle" plus a Vehicle block
  asking for Kilometers* and Fuel type* → "Update vehicle" shows the programs. Opening `/quote/{id}/warranty/edit` by address shows
  only that alert.
- **Summary alert** "The quote could not be refreshed. Showing saved amounts. Reload the page to retry." on 7067 (Extended warranty
  + Esthetic protection, financing company chosen on the steps); it stayed after one reload; no failing request; generation worked.
- **One Summary "Generate Contract" on 7067** → `POST /quote/7067/checkout` → 302 → details in about 6 s: warranty `26df1-880`,
  Esthetic `PNA-0000000060`, no invoice message. Both PDFs (`/warranty/880/pdf`, `/quote/7067/permaplate-contract-download`)
  answered 200 and print the client saved on the check-out Client step (name, address, both phones, email). The quote then shows a
  Financing card "AutoCapital Canada" (from the steps' required Financing company select).
- Contract dates: warranty "Start Date: 2026-11-23"; Esthetic delivery and start date 2026-11-24 (its step's hidden delivery date
  was pre-filled 2026-11-24 at 21:38 Montréal time on 2026-11-23).

### On Dev (v2dev) — check-out wizard steps seen by AP-2567 s4, mapped 2026-11-23 batch (run 2026-11-24T02:48–03:04Z UTC)

Dev facts only; staging not checked. Dealer 1380, quotes 7069–7080 (vehicles 1507–1518). Source:
`qa-artifacts/4-execution-results/no-sprint/execution-log_AP-2567_2026-11-23.md`. Seen on these quotes only.

- **Vehicle step lock on "Create a quote" quotes:** with the VIN set, `/checkout/vehicle` shows the alert
  `vehicle.vehicle.kilometersThis value should not be blank.` (AP-2560 saw `…price…`). The step offers only VIN and Delivery date;
  "Next" saves ("Vehicle saved") and 302s back to the same step. The step bar items are not links; only "Back" and "Next" are offered.
  `/quote/{id}/checkout/client` still opens by address, and there the step bar ticks Vehicle as done.
- **Client "Add" on the details page** (`/quote/{id}/client?redirect=…`) opens a **"Client" modal** on the details page (16 inputs incl.
  FORM-L25 consent); its Save returns to details with "Client saved".
- **Product steps on arrival show no field errors** — only the `*` markers (roadside Stock number*, In service date*; Esthetic
  Financing company*). Errors appear after "Next": red box "In service date: This value should not be blank." plus the message under the field.
- **Products step submit is "Next"**; the Summary row "Edit" pencil (`/checkout/product/roadside`) reopens a step. A hidden (`d-none`)
  `checkout_product_save[roadside][generateContract]` submit sits in the roadside form.
- **One Summary "Generate Contract" on 7080** (Esthetic + Roadside) → `POST /quote/7080/checkout` 302 → details in 6.5 s, "The contracts
  have been generated successfully": Esthetic `PNA-0000000061`, AutoShield #2850 (App Number RHTWQ-2850, OPEN_SUBMITTED; Stock number and
  In service date on `/quote/{id}/auto-shield-contract/{id}` match the step values; Effective Date = the UTC timestamp of the click).
  The 7080 Summary showed "The quote could not be refreshed…" with no failing request. The Esthetic contract page embeds the PDF
  (`/permaplate-contract-download` answered 200).

- **Re-run 2026-11-24T03:20–03:27Z UTC (AP-2567 s4, R3 F-6 — adds to the "Vehicle step lock" bullet above, which stays as written):**
  fields set before the check-out, and what Step 1 did then. Quote 7083 (vehicle 1521, no VIN): Kilometers 15000 + Fuel type GASOLINE
  through the Extended warranty modal's "Update vehicle" (accepted without a VIN, "Vehicle saved"), and Price 25000 on `/quote/{id}/vehicle`
  → Step 1 showed only the VIN alert; after the VIN "Next" the dealer moved on to the Client step. Quotes 7084 / 7085 (vehicles 1522 / 1523,
  VIN present): Price 25000, Kilometers 15000, GASOLINE, Cylinders 4, Engine size 1.8 on `/vehicle/{id}/edit` → the header "Generate Contract"
  opened the Client step directly, with no Step 1 alert. Which product asks for which vehicle value is still not mapped (Q-018 open).
- **Financed quote with an Extended warranty (7081, financing AutoCapital Canada):** header "Generate Contract" → `GET /quote/{id}/checkout` 200,
  the Summary at once (no Financing card on it). The quote financing form `/quote/{id}/financing` requires Date of birth, Province, Type,
  Net amount financed, Residual, Payment frequency, Term months, Interest rate and Financing company.
