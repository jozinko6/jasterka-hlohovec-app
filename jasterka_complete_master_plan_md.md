# Reštaurácia Jašterka Hlohovec
# Kompletný Master Plan

Version: 1.0
Status: Planning
Architecture Style: Modular AI-Assisted Development
Primary AI Workflow: Codex / Cursor / ChatGPT Coding Agents

---

# Vízia projektu

Cieľom projektu je vytvoriť moderný gastro ekosystém pre Reštauráciu Jašterka Hlohovec.

Projekt nebude iba obyčajná web stránka.

Výsledkom má byť:

- moderný prezentačný web
- online objednávkový systém
- interný kitchen workflow systém
- rozvozový systém
- courier management systém
- smart dispatch systém
- route optimization systém
- mini alternatíva k Wolt/Bolt pre lokálny región

---

# Hlavné ciele

## Zákazník musí vedieť

- prezerať menu
- filtrovať jedlá
- objednať jedlo online
- vybrať pickup alebo delivery
- zaplatiť objednávku
- sledovať stav objednávky
- rezervovať stôl
- pozrieť galériu
- kontaktovať reštauráciu

---

## Kuchyňa musí vedieť

- prijímať objednávky
- meniť stavy objednávok
- rozdeliť položky podľa staníc
- tlačiť kitchen tickets
- vidieť prioritné objednávky
- sledovať časy prípravy

---

## Admin musí vedieť

- spravovať menu
- spravovať denné menu
- spravovať objednávky
- spravovať kuriérov
- spravovať rozvozové zóny
- sledovať štatistiky
- spravovať rezervácie
- nastavovať delivery pravidlá

---

## Kuriér musí vedieť

- prihlásiť sa
- rezervovať smenu
- byť ONLINE/OFFLINE
- prijímať objednávky
- navigovať sa cez Google Maps
- potvrdiť pickup
- potvrdiť doručenie
- sledovať earnings
- vidieť optimalizovanú trasu

---

# Technologický stack

## Frontend

- Next.js App Router
- TypeScript
- Tailwind CSS
- Framer Motion
- Zustand
- React Hook Form
- Zod

---

## Backend

- Prisma
- PostgreSQL
- Next.js Server Actions
- REST endpoints podľa potreby

---

## Maps & Routing

- Google Maps Directions API
- Google Distance Matrix API
- Google Places API

---

## Notifications

Budúcnosť:

- Firebase Cloud Messaging
- Web Push
- SMS gateway
- Email provider

Začiatok:

- NotificationLog
- console notifications

---

# AI Development Workflow

Projekt musí byť vyvíjaný po malých krokoch.

NIKDY:

- nerobiť veľké refactory
- neprepisovať fungujúce súbory
- nepridávať veľa feature naraz
- nenechať build dlho rozbitý

VŽDY:

1. malá feature
2. build check
3. progress update
4. pokračovať ďalej

---

# Povinné dokumentačné súbory

```txt
/docs
  PROJECT_BRIEF.md
  ARCHITECTURE.md
  DATABASE_PLAN.md
  IMPLEMENTATION_PLAN.md
  DELIVERY_SYSTEM_PLAN.md
  UI_GUIDELINES.md
  PROGRESS.md
  ISSUES.md

AGENTS.md
```

---

# AGENTS.md pravidlá

Codex musí:

- robiť malé kroky
- po každom kroku overiť build
- opravovať iba prvú chybu
- neprepisovať celé komponenty bez dôvodu
- používať placeholdery namiesto veľkých refactorov
- zapisovať progres do markdown súborov

---

# UI štýl

## Vizuálny smer

Moderný premium gastro dizajn.

Farby:

- olivová zelená
- tmavozelená
- krémová
- teplé béžové odtiene
- jemná oranžová pre CTA

---

## Atmosféra

- tradičná slovenská reštaurácia
- moderný vzhľad
- premium food photography
- elegantné typography
- moderné cards
- veľké CTA sekcie

---

## Logo

Existujúce logo zostáva zachované.

Úpravy:

- upscale
- modernized edges
- glow/shadow varianty
- monochrome variant
- dark/light variant
- favicon verzia
- mobile simplified version

---

# Hlavné moduly systému

# 1. PUBLIC WEBSITE

## Homepage

Sekcie:

- hero banner
- CTA objednať
- CTA rezervácia
- odporúčané jedlá
- denné menu
- pizza sekcia
- oslavy
- benefity
- rozvoz info
- footer

---

## Menu systém

Kategórie:

- Pizza
- Denné menu
- Polievky
- Kuracie jedlá
- Bravčové jedlá
- Hovädzie jedlá
- Misy
- Šaláty
- Nápoje
- Dezerty

Funkcie:

- filter
- search
- allergen display
- popular items
- featured items
- options/addons

---

## Pizza sekcia

Špeciálny layout:

- veľké pizza cards
- ingredients
- size variants
- extra ingredients
- pizza builder

---

## Rezervácie

Možnosti:

- reštaurácia
- terasa
- salónik
- oslavy
- firemné akcie

---

## Galéria

Kategórie:

- interiér
- jedlá
- pizza
- oslavy
- terasa

---

# 2. CART & CHECKOUT SYSTEM

# Cart System

Funkcie:

- add/remove item
- quantity management
- item notes
- addons/options
- subtotal
- delivery fee
- total

---

# Checkout

Typy:

- pickup
- delivery

Možnosti:

- ASAP
- scheduled order

Platby:

- cash
- card on delivery
- online card (future)

---

# Order Tracking

Statusy:

- NEW
- ACCEPTED
- PREPARING
- READY_FOR_PICKUP
- OUT_FOR_DELIVERY
- COMPLETED
- REJECTED

Zákazník vidí:

- timeline
- ETA
- order detail
- courier status

---

# 3. KITCHEN SYSTEM

# Kitchen Dashboard

Stĺpce:

- Nové
- Prijaté
- Pripravuje sa
- Ready

---

# Kitchen Stations

- KITCHEN
- PIZZA
- BAR
- DELIVERY

---

# Kitchen Features

- order timers
- priority indicators
- print tickets
- station separation
- quick status actions
- polling / realtime

---

# 4. DELIVERY SYSTEM

# Delivery Types

## Bicycle Courier

Použitie:

- centrum Hlohovca
- krátke trasy

Výhody:

- lacné
- rýchle
- eco

---

## Car Courier

Použitie:

- okolité obce
- batching
- väčšie objednávky

---

# Delivery Zones

Príklady:

- Hlohovec
- Šulekovo
- Leopoldov
- Madunice
- Červeník
- Koplotovce

Každá zóna:

- fee
- ETA
- preferred vehicle
- minimum order
- batching rules

---

# Courier System

# Courier Features

- online/offline
- active shifts
- route navigation
- delivery acceptance
- earnings
- ratings
- active deliveries

---

# Courier Vehicles

Enum:

```txt
BICYCLE
CAR
SCOOTER
```

---

# Shift System

Kuriéri:

- rezervujú smeny
- majú availability
- majú peak bonusy

Admin:

- nastavuje smeny
- maximálny počet kuriérov
- peak hours

---

# Dispatch System

Systém rozhoduje:

- ktorý kuriér dostane objednávku
- podľa vzdialenosti
- podľa typu vozidla
- podľa lokality
- podľa vyťaženia
- podľa ETA

---

# Route Optimization

FÁZA 1:

- Google Maps ETA
- jednoduché priradenie

FÁZA 2:

- optimized waypoints
- nearest courier

FÁZA 3:

- batching
- multi-drop delivery

FÁZA 4:

- smart dispatch AI

---

# Google Maps integrácia

## APIs

### Directions API

Použitie:

- navigácia
- optimalizované trasy

---

### Distance Matrix API

Použitie:

- ETA
- vzdialenosti
- traffic

---

### Places API

Použitie:

- validácia adries
- autocomplete

---

# 5. ADMIN SYSTEM

# Admin Dashboard

Widgety:

- dnešné objednávky
- tržby
- top jedlá
- delivery stats
- active couriers
- peak hours

---

# Admin moduly

- objednávky
- menu
- denné menu
- kuriéri
- smeny
- rozvozové zóny
- rezervácie
- settings
- analytics

---

# 6. DATABASE ARCHITECTURE

# Core Entities

## User

Role:

- ADMIN
- MANAGER
- KITCHEN
- DELIVERY

---

## Category

---

## MenuItem

---

## MenuItemOption

---

## DailyMenu

---

## Order

---

## OrderItem

---

## OrderStatusHistory

---

## DeliveryZone

---

## Reservation

---

## GalleryImage

---

## RestaurantSetting

---

## NotificationLog

---

## Courier

---

## CourierShift

---

## DeliveryTask

---

## RouteBatch

---

# 7. IMPLEMENTATION ROADMAP

# FÁZA 0 – Audit & Stabilization

Cieľ:

- build musí fungovať
- Prisma validate musí fungovať
- seed musí fungovať

---

# FÁZA 1 – Homepage UI

Implementovať:

- modern hero
- responsive layout
- CTA
- footer
- navigation

BEZ backendu.

---

# FÁZA 2 – Menu UI

Implementovať:

- menu cards
- pizza layout
- categories
- placeholders

---

# FÁZA 3 – Prisma schema

Implementovať:

- stabilnú DB architektúru
- relations
- enums
- migrations

---

# FÁZA 4 – Seed Data

Implementovať:

- admin account
- menu
- pizza
- delivery zones
- settings

---

# FÁZA 5 – Service Layer

Implementovať:

- menu-service
- order-service
- settings-service
- reservation-service

---

# FÁZA 6 – Cart System

Implementovať:

- Zustand cart
- add/remove item
- totals
- CartDrawer

---

# FÁZA 7 – Checkout

Implementovať:

- pickup
- delivery
- validations
- create order
- order tracking

---

# FÁZA 8 – Kitchen Dashboard

Implementovať:

- kitchen workflow
- status changes
- ticket printing
- polling

---

# FÁZA 9 – Courier Panel

Implementovať:

- courier login
- online/offline
- assigned deliveries
- navigation

---

# FÁZA 10 – Dispatch Engine

Implementovať:

- auto assignment
- ETA calculation
- nearest courier logic

---

# FÁZA 11 – Route Optimization

Implementovať:

- batching
- optimized routes
- grouped deliveries

---

# FÁZA 12 – Analytics & Economy

Implementovať:

- courier earnings
- delivery statistics
- peak hour analytics
- profitability metrics

---

# 8. CODEx WORKFLOW RULES

Každý prompt:

- iba jedna feature
- iba jedna zodpovednosť
- build check po dokončení
- update PROGRESS.md
- stop po dokončení

---

# Zakázané

- veľké refactory
- prepisovanie fungujúceho kódu
- mixovanie backend + UI + Prisma naraz
- nenechať build dlho rozbitý

---

# Odporúčaný workflow

1. UI shell
2. stabilný build
3. Prisma
4. services
5. cart
6. checkout
7. kitchen
8. courier
9. dispatch
10. optimization

---

# Finálny cieľ projektu

Výsledkom má byť:

- moderný gastro web
- vlastný delivery systém
- vlastný dispatch systém
- lokálna alternatíva k Wolt/Bolt
- efektívnejší rozvoz
- nižšie poplatky
- vyššia kontrola nad zákazníkmi
- lepšia ekonomika pre reštauráciu
- férový systém pre kuriérov

