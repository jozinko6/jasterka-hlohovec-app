# Implementation Plan

Implementácia je rozdelená na malé fázy. V jednom behu sa implementuje maximálne jedna fáza. Po každej fáze sa aktualizuje `docs/PROGRESS.md`.

## Fáza 0: audit projektu

- zisti aktuálnu štruktúru
- zisti `package.json`
- zisti Prisma stav
- zisti existujúce stránky
- nič nemeň, iba zapíš stav do `docs/PROGRESS.md`

## Fáza 1: stabilizácia

- zabezpeč, aby `npm run build` prešiel
- ak padá build, oprav iba prvú chybu
- ak padá Prisma, oprav iba Prisma chybu

## Fáza 2: dokumentácia a konštanty

- vytvor slovenské preklady statusov
- vytvor `formatPrice`, `formatDate`, `formatTime`
- zabezpeč, že Decimal sa renderuje správne

## Fáza 3: Prisma schema

- implementuj alebo uprav Prisma schema iba vtedy, ak projekt už builduje
- po zmene spusti `prisma validate`
- po zmene spusti `prisma generate`

## Fáza 4: seed

- vytvor idempotentný seed
- admin používateľ
- kategórie
- ukážkové jedlá
- rozvozové zóny
- nastavenia prevádzky

## Fáza 5: service vrstva

- `menu-service`
- `daily-menu-service`
- `delivery-zone-service`
- `order-service`
- `reservation-service`
- `settings-service`

## Fáza 6: verejné stránky

- homepage
- menu
- pizza
- denné menu
- kontakt
- rezervácia placeholder

## Fáza 7: košík

- cart store
- CartDrawer
- pridanie položiek
- úprava množstva

## Fáza 8: checkout

- pickup
- delivery
- delivery zones
- vytvorenie objednávky

## Fáza 9: sledovanie objednávky

- `/objednavka/[orderCode]`
- status timeline

## Fáza 10: kuchynský panel

- nové objednávky
- prijatie objednávky
- zmena stavov
- polling

## Fáza 11: admin

- základný dashboard
- objednávky
- jedlá
- denné menu
- rozvozové zóny
- rezervácie

Dôležité:

- V jednom behu implementuj maximálne jednu fázu.
- Po každej fáze aktualizuj `docs/PROGRESS.md`.
