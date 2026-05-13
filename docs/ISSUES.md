# Issues

## PowerShell profile warning

Pri spustani shell prikazov sa vypisuje:

`File C:\Users\Test_Admin\Documents\WindowsPowerShell\profile.ps1 cannot be loaded because running scripts is disabled on this system.`

Vplyv:

- Audit prebehol uspesne.
- Vystupy prikazov su znecistene varovanim.
- Nejde o chybu projektu, skor o lokalne nastavenie shellu.

Odporucanie:

- Neriesit v ramci aplikacneho kodu.
- Ak bude potrebne cistejsie logovanie, pouzit shell bez nacitania profilu alebo upravit lokalne PowerShell nastavenie mimo projektu.

## Prisma validate requires DATABASE_URL

Pri spusteni `prisma validate` bez environment premennej `DATABASE_URL` Prisma skonci chybou:

`Environment variable not found: DATABASE_URL.`

Vplyv:

- Nejde o chybu schemy.
- Validacia prejde, ked sa pre prikaz nastavi docasna hodnota `DATABASE_URL`.

Odporucanie:

- Pred Prisma prikazmi mat nastavene `.env` alebo docasne nastavit `DATABASE_URL` v shelli.

## Prisma too many clients in Next dev

Pri otvoreni server-rendered stranok v dev rezime sa objavila chyba:

`Too many database connections opened: FATAL: sorry, too many clients already`

Pricina:

- `PrismaClient` bol ulozeny iba v module-level premennej.
- Next.js dev server s Turbopack vie pri reloadovani modulov vytvorit viac instancii klienta.

Oprava:

- `lib/prisma.ts` pouziva `globalThis` singleton, aby dev reloady recyklovali jednu instanciu Prisma klienta.
- Dev server bol restartovany na porte `3001`, aby sa uvolnili stare spojenia.

Overenie:

- `npm.cmd run build` presiel uspesne.
- `GET http://localhost:3001/rozvoz` vratil `200` a neobsahoval chybu `Too many database connections`.

## Hydration warning from browser-injected attributes

V dev konzole sa objavil React hydration warning s atributmi:

- `bis_register`
- `bis_skin_checked`
- `__processed_...`

Pricina:

- Tieto atributy nevytvara aplikacia.
- Ide o upravu DOM pred hydrataciou, typicky browser extension alebo bezpecnostny doplnok.

Oprava:

- V `app/layout.tsx` bol doplneny `suppressHydrationWarning` na `<html>` a `<body>`.
- Kedze warning pokracoval hlbsie v strome, bol doplneny aj maly `beforeInteractive` cleanup script.
- Script pred hydrataciou odstrani iba atributy `bis_skin_checked`, `bis_register` a atributy zacinajuce `__processed_`.

Overenie:

- `npm.cmd run build` presiel uspesne.

Poznamka:

- Ak by varovanie stale vznikalo hlboko na jednotlivych odkazoch, treba overit stranku v prehliadaci bez rozsireni. Kod aplikacie negeneruje `bis_*` atributy.

## Decimal objects passed to client components

Na `/menu` sa v konzole objavila chyba:

`Only plain objects can be passed to Client Components from Server Components. Decimal objects are not supported.`

Pricina:

- Server stranky `/menu` a `/pizza` posielali do klientského `MenuItemCard` cele Prisma objekty.
- Tieto objekty obsahovali `Decimal` ceny a pri options aj dalsie Prisma data.

Oprava:

- V `app/(public)/menu/page.tsx` a `app/(public)/pizza/page.tsx` sa pred odovzdanim do client komponentu vytvara jednoduchy plain object.
- `price` sa konvertuje cez `toNumber()`.
- Nepotrebne nested Prisma polia ako `category`, `options`, `createdAt` a `updatedAt` sa do `MenuItemCard` neposielaju.

Overenie:

- `npm.cmd run build` presiel uspesne.
- Ciste otvorenie `/menu` a `/pizza` v in-app browseri nevratilo nove console `error` ani `warn` zaznamy.
