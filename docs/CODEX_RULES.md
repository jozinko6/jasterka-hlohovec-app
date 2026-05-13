# Codex Rules

- Nerob veľký refactor.
- Neprepisuj existujúce fungujúce súbory bez dôvodu.
- Neodstraňuj súbory, ak ich vieš upraviť.
- Ak treba vytvoriť placeholder, vytvor minimálny komponent.
- Ak je chyba v TypeScripte, oprav iba danú chybu.
- Ak je chyba v Prisma, oprav iba Prisma.
- Ak je chyba v Decimal, použi `formatPrice`.
- Ak sa mení `schema.prisma`, vždy over `prisma validate`.
- Ak sa mení routa, vždy over build.
- Ak je nejasnosť, zapíš ju do `docs/ISSUES.md` a pokračuj bezpečnou minimálnou implementáciou.
