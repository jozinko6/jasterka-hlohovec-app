# Reštaurácia Jašterka Hlohovec

Moderná Next.js aplikácia pre reštauráciu, pizzeriu, denné menu, online objednávky, rezervácie, kuchynský panel, rozvoz a admin správu.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Prisma ORM
- PostgreSQL
- Zod
- Zustand
- bcryptjs

## Spustenie lokálne

```bash
npm install
cp .env.example .env
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
npm run dev
```

Aplikácia lokálne beží na `http://localhost:3000`, prípadne na porte zadanom pri `next dev`.

## Environment premenné

Pozri `.env.example`.

Pre Vercel/Railway/Render nastav najmä:

- `DATABASE_URL`
- `NEXTAUTH_SECRET`
- `NEXTAUTH_URL`
- `PUBLIC_SITE_URL`
- `ADMIN_EMAIL`
- `ADMIN_PASSWORD`

## Testovacie účty

- Admin: `admin@jasterka.local` / `Admin12345!`
- Kuchyňa: `kuchyna@jasterka.local` / `Kuchyna12345!`
- Rozvoz: `rozvoz@jasterka.local` / `Rozvoz12345!`

## Dôležité routy

- `/`
- `/menu`
- `/pizza`
- `/denne-menu`
- `/objednat`
- `/rezervacia`
- `/kontakt`
- `/admin`
- `/kuchyna`
- `/rozvoz`

## Poznámka k fotografiám

Majiteľ reštaurácie dal súhlas na použitie fotografií z pôvodného webu `jasterkahlohovec.sk`. V projekte sú pripravené placeholder cesty v `public/images`, reálne produkčné fotografie treba pred ostrým nasadením doplniť a skontrolovať.

## Stav

Projekt obsahuje technický základ, seed dáta, verejné stránky, košík, checkout, sledovanie objednávky, kuchynský panel, rozvozový panel a základnú administráciu.
