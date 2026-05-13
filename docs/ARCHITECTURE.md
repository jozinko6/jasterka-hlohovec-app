# Architecture

Použitý stack:

- Next.js App Router
- TypeScript
- Tailwind CSS
- Prisma
- PostgreSQL
- Zod
- React Hook Form
- Zustand alebo Context pre košík
- bcrypt/bcryptjs pre heslá

Architektúra:

- `/app` pre routy
- `/components` pre UI komponenty
- `/lib` pre utility
- `/lib/services` pre server-side service vrstvu
- `/prisma` pre schema a seed
- `/docs` pre dokumentáciu

Pravidlá:

- Prisma sa nesmie používať v client komponentoch.
- Všetky ceny musia byť Decimal v DB.
- Decimal sa nesmie renderovať priamo v React JSX.
- Všetky ceny v UI musia ísť cez `formatPrice()`.
- Server nesmie veriť cenám z klienta.
- Objednávka musí ukladať snapshot názvu a ceny.
- Všetky UI texty majú byť po slovensky.
