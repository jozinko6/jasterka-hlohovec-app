# Progress

## 2026-05-13: Fáza 0 audit projektu

Vykonaný bol iba audit a vytvorenie dokumentácie. Neboli menené súbory v `app`, `components`, `lib` ani `prisma`.

### Štruktúra hlavných priečinkov

V koreňovom priečinku existujú:

- `.git`
- `.next`
- `app`
- `components`
- `lib`
- `node_modules`
- `prisma`
- `public`
- `docs`

Hlavné konfiguračné súbory:

- `.env.example`
- `.gitignore`
- `AGENTS.md`
- `CLAUDE.md`
- `components.json`
- `eslint.config.mjs`
- `next-env.d.ts`
- `next.config.ts`
- `package-lock.json`
- `package.json`
- `postcss.config.mjs`
- `proxy.ts`
- `tsconfig.json`

### package.json scripts

Aktuálne scripts:

- `dev`: `next dev`
- `build`: `next build`
- `start`: `next start`
- `lint`: `eslint`
- `prisma:generate`: `prisma generate`
- `prisma:migrate`: `prisma migrate dev`
- `prisma:seed`: `tsx prisma/seed.ts`
- `prisma:studio`: `prisma studio`

### Prisma stav

- `prisma/schema.prisma` existuje.
- `prisma/seed.ts` existuje.

Prisma validácia nebola v tomto kroku spustená, pretože úloha výslovne žiadala iba audit a dokumentáciu.

### Existujúce app routy

V projekte existujú verejné routy:

- `/`
- `/denne-menu`
- `/galeria`
- `/kontakt`
- `/menu`
- `/objednat`
- `/objednavka/[orderCode]`
- `/oslavy`
- `/pizza`
- `/rezervacia`

Existujú admin routy:

- `/admin`
- `/admin/denne-menu`
- `/admin/galeria`
- `/admin/jedla`
- `/admin/kategorie`
- `/admin/login`
- `/admin/nastavenia`
- `/admin/objednavky`
- `/admin/otvaracie-hodiny`
- `/admin/pizza`
- `/admin/pouzivatelia`
- `/admin/prilohy-extra`
- `/admin/rezervacie`
- `/admin/rozvozove-zony`

Existujú prevádzkové routy:

- `/kuchyna`
- `/rozvoz`

Existujú API routy:

- `/api/orders`
- `/api/reservations`

### Zistenia

- Projekt je už inicializovaný ako Next.js aplikácia.
- `package.json` obsahuje požadované skripty vrátane Prisma skriptov.
- Prisma schema aj seed sú prítomné.
- App Router routy sú prítomné pre verejný web, admin, kuchyňu aj rozvoz.
- PowerShell pri každom shell príkaze vypisuje chybu načítania profilu `Documents\WindowsPowerShell\profile.ps1`; audit to neblokuje, ale treba to evidovať v `docs/ISSUES.md`.

### Odporúčaný ďalší najmenší krok

Fáza 1: stabilizácia. Spustiť `npm run build`. Ak build padne, opraviť iba prvú chybu v poradí a zapísať výsledok sem.

## 2026-05-13: Fáza 1 stabilizácia

Spustené: `npm.cmd run build`.

Prvá chyba:

- Súbor: `app/(public)/denne-menu/page.tsx`
- Problém: React JSX dostal hodnotu s typom `Decimal` v poli denných menu položiek. TypeScript hlásil: `Type 'string | Decimal' is not assignable to type 'ReactNode'`.

Oprava:

- Upravené iba mapovanie položiek denného menu z tuple polí na objekty `{ name, price }`.
- Cena ostala renderovaná cez `formatPrice()`.

Ďalší krok:

- Znova spustiť `npm.cmd run build`.

### Piaty build pokus

Spustené: `npm.cmd run build`.

Výsledok:

- Build prešiel úspešne.
- TypeScript kontrola prešla.
- Statické stránky sa vygenerovali.

Fáza 1 stabilizácia je dokončená.

## 2026-05-13: Fáza 2 UI shell / homepage polish

Rozsah:

- Upravená iba homepage a povolené layout komponenty.
- Bez zmien v Prisma, databáze, services, objednávkovej logike, checkout flow, kuchyni alebo admin logike.

Zmenené súbory:

- `app/(public)/page.tsx`
- `components/layout/Header.tsx`
- `components/layout/Footer.tsx`

Čo bolo doplnené:

- moderný gastro hero banner s olivovou zelenou a tehlovým CTA
- horná info lišta s adresou, otváracími hodinami a rozvozom
- CTA tlačidlá `Objednať online` a `Rezervovať stôl`
- hero feature card pre kvalitné suroviny, pizzu, rozvoz a oslavy
- štyri hlavné navigačné karty: Denné menu, Jedálny lístok, Pizza, Oslavy a posedenia
- benefit strip: Rozvoz, Osobný odber, Denné menu, Platba
- upravený header s čitateľnou navigáciou a výrazným CTA
- upravený footer s kontaktom a rýchlymi odkazmi

Overenie:

- Spustené `npm.cmd run build`.
- Build prešiel úspešne.

## 2026-05-13: Fáza 3 Prisma schema

Rozsah:

- Skontrolovaná aktuálna Prisma schéma voči `docs/DATABASE_PLAN.md`.
- Schéma už obsahuje plánované entity, enumy, obojstranné relations a základné indexy.
- Neboli vykonané žiadne zmeny v `prisma/schema.prisma`.

Overenie:

- Prvý beh `prisma validate` zlyhal, pretože v shell prostredí nebol nastavený `DATABASE_URL`.
- Opakovaný beh s dočasným `DATABASE_URL` prešiel úspešne:
  - `The schema at prisma\schema.prisma is valid`
- Spustené `npm.cmd run build`.
- Build prešiel úspešne.

Poznámka:

- `prisma generate` nebolo potrebné spúšťať, pretože Prisma schéma sa v tejto fáze nemenila.

Fáza 3 je dokončená bez kódových zmien.

### Štvrtý build pokus

Spustené: `npm.cmd run build`.

Prvá chyba v tomto pokuse:

- Súbor: `components/menu/MenuCatalog.tsx`
- Problém: `MenuItemDTO` má `allergens` ako `string | null | undefined`, zatiaľ čo `MenuItemCard` po predchádzajúcej oprave očakával `string[]`.

Oprava:

- Upravený iba `components/menu/MenuItemCard.tsx`.
- `allergens` teraz akceptuje `string[] | string | null | undefined` a pred renderom sa normalizuje.

Ďalší krok:

- Znova spustiť `npm.cmd run build`.

### Tretí build pokus

Spustené: `npm.cmd run build`.

Prvá chyba v tomto pokuse:

- Súbor: `components/menu/MenuCatalog.tsx`
- Problém: `MenuCatalog` posielal do `MenuItemCard` objekt typu `MenuItemDTO`, ale `MenuItemCard` očakával plný Prisma `MenuItem` vrátane `createdAt` a `updatedAt`.

Oprava:

- Upravený iba typ props v `components/menu/MenuItemCard.tsx`.
- Komponent teraz očakáva len polia, ktoré skutočne renderuje: názov, popis, gramáž, cenu, alergény a pracovisko.

Ďalší krok:

- Znova spustiť `npm.cmd run build`.

### Druhý build pokus

Spustené: `npm.cmd run build`.

Prvá chyba v tomto pokuse:

- Súbor: `app/admin/(panel)/jedla/page.tsx`
- Problém: TypeScript nevidel `item.category`, hoci service vrstva používa Prisma `include: { category: true }`.
- Sprievodný signál: typy zodpovedali staršiemu Prisma Client tvaru.

Oprava:

- Bez zmeny aplikačného kódu bol spustený `prisma generate`, aby sa Prisma Client zosúladil s aktuálnou schémou.

Ďalší krok:

- Znova spustiť `npm.cmd run build`.

## 2026-05-13: Faza 4 seed

Rozsah:

- Obnoveny a doplneny `prisma/seed.ts`.
- Seed obsahuje testovacich pouzivatelov pre admina, kuchynu a rozvoz.
- Seed vytvara kategorie, ukazkove jedla, pizza options, rozvozove zony, otvaracie hodiny, nastavenia, denne menu a placeholder galeriove zaznamy.
- Pouzite su idempotentne operacie `upsert` tam, kde schema poskytuje unikatne kluce.
- Pri pizza options a galeriovych placeholderoch sa pred vlozenim odstrania existujuce zaznamy v danom rozsahu, aby opakovany seed nevytvaral duplicity.

Overenie:

- Prisma schema sa nemenila, preto nebolo potrebne spustat `prisma validate` ani `prisma generate`.
- Spustene `npm.cmd run build`.
- Build presiel uspesne.

Poznamka:

- Seed nebol spusteny proti databaze, pretoze cielom tejto fazy bola priprava stabilneho seed suboru a build overenie. Pri dalsom databazovom kroku odporucam spustit `npm.cmd run prisma:seed` s realnym `DATABASE_URL`.

## 2026-05-13: Faza 5 service vrstva

Rozsah:

- Skontrolovane existujuce subory v `lib/services`.
- Upravena iba server-side service vrstva a notifikacna utilita.
- `settings-service` ma citatelne slovenske fallback hodnoty a vracia fallbacky spolu s databazovymi nastaveniami.
- `delivery-zone-service` vracia slovenske chyby a pouziva `formatPrice()` pri minimalnej objednavke.
- `order-service` kontroluje zapnute objednavanie, rozvoz a osobny odber pred vytvorenim objednavky.
- `order-service` validuje povolene prechody stavov objednavky.
- Detail objednavky a kuchynske objednavky nacitavaju aj rozvozovu zonu, polozky, options a historiu stavov.
- `NotificationService` zapisuje slovenske texty pre vytvorenie, prijatie, odmietnutie, pripravenie, odovzdanie na rozvoz a dokoncenie objednavky.

Overenie:

- Prisma schema sa nemenila, preto nebolo potrebne spustat `prisma validate` ani `prisma generate`.
- Spustene `npm.cmd run build`.
- Build presiel uspesne.

Poznamka:

- UI, routy, checkout, admin ani kuchynsky panel sa v tejto faze nemenili.

## 2026-05-13: Faza 6 verejne stranky

Rozsah:

- Upratane verejne stranky: denne menu, jedalny listok, pizza, objednat, rezervacia, galeria, oslavy a kontakt.
- Opravene citatelne slovenske UI texty na verejnych strankach a v jednoduchych zdielanych komponentoch.
- `MenuItemCard` zobrazuje obrazok, odporucane/oblubene badge, vypredany stav, gramaz, alergeny, pracovisko a cenu cez `formatPrice()`.
- Doplnene zakladne empty states pre menu, pizzu a denne menu.
- Kontakt zobrazuje nastavenia prevadzky, otvaracie hodiny a miesto pre mapu.
- Rezervacia ostava iba placeholder, bez implementacie odosielania formulara.

Overenie:

- Prisma schema sa nemenila, preto nebolo potrebne spustat `prisma validate` ani `prisma generate`.
- Spustene `npm.cmd run build`.
- Build presiel uspesne.

Poznamka:

- Kosik, checkout, kuchynsky panel, admin a objednavkova logika sa v tejto faze nemenili.

## 2026-05-13: Faza 7 kosik

Rozsah:

- Rozsireny `components/cart/use-cart.ts` na plnohodnotny Zustand store pre kosik.
- Store podporuje pridanie polozky, zlucenie rovnakej polozky s rovnakymi options a poznamkou, odstranenie, zmenu mnozstva, zmenu poznamky, vycistenie kosika, subtotal, pocet poloziek a otvorenie/zatvorenie draweru.
- Implementovany `CartDrawer` ako responzivny panel: na desktope sprava, na mobile ako spodny panel.
- Kosik zobrazuje polozky, options, poznamku, mnozstvo, cenu polozky, subtotal a odkaz na `/objednat`.
- `MenuItemCard` je klientsky komponent a vie pridat dostupnu polozku do kosika cez tlacidlo `+ Pridat`.
- Pri pridani polozky sa zobrazi toast potvrdenie.

Overenie:

- Prisma schema sa nemenila, preto nebolo potrebne spustat `prisma validate` ani `prisma generate`.
- Spustene `npm.cmd run build`.
- Build presiel uspesne.

Poznamka:

- Checkout a vytvorenie objednavky sa v tejto faze nemenili. Odkaz z kosika smeruje na existujucu placeholder routu `/objednat`.

## 2026-05-13: Faza 8 checkout

Rozsah:

- Implementovany zakladny funkcny checkout v `components/checkout/CheckoutForm.tsx`.
- Stranka `/objednat` nacitava aktivne rozvozove zony zo service vrstvy a posiela ich do checkout komponentu.
- Checkout pouziva existujuci Zustand kosik, zobrazuje suhrn objednavky, subtotal, dopravu a celkovu cenu.
- Podporeny je osobny odber a rozvoz.
- Pri rozvoze sa vybera rozvozova zona, zobrazuje sa cena dopravy, minimalna objednavka a odhadovany cas dorucenia.
- Checkout blokuje prazdny kosik, minimalnu objednavku pod limitom a dvojite odoslanie pocas submitu.
- Objednavka sa odosiela cez existujuce `/api/orders`.
- Po uspesnom vytvoreni objednavky sa kosik vycisti a pouzivatel je presmerovany na `/objednavka/[orderCode]`.
- API odpoved pre vytvorenie objednavky vracia `orderCode`, `orderNumber` a `redirectUrl`.
- Opravene citatelne slovenske hlasky v `lib/validations.ts` pre existujuce Zod schemy.

Overenie:

- Prisma schema sa nemenila, preto nebolo potrebne spustat `prisma validate` ani `prisma generate`.
- Spustene `npm.cmd run build`.
- Build presiel uspesne.

Poznamka:

- Online platba ostava vypnuta ako pripravovana moznost.
- Checkout pouziva existujucu service vrstvu, ktora ceny aj dostupnost overuje na serveri.

## 2026-05-13: Faza 9 sledovanie objednavky

Rozsah:

- Rozsirena stranka `/objednavka/[orderCode]`.
- Stranka zobrazuje cislo objednavky, kod sledovania, aktualny stav, typ objednavky a odhadovany cas, ak bol potvrdeny.
- Doplnene zobrazenie poloziek objednavky, options, poznamok, subtotalu, dopravy, celkovej sumy, platby, kontaktu a adresy pri rozvoze.
- `OrderStatusTimeline` rozlisuje osobny odber a rozvoz.
- Pri odmietnutej alebo zrusenej objednavke sa zobrazi cervene upozornenie a dovod z historie stavov, ak existuje.
- Doplnene jednoduche tlacidlo/odkaz `Obnovit stav`.
- Opravene slovenske preklady v `lib/constants.ts`.
- Opraveny default text v `EmptyState`.

Overenie:

- Prisma schema sa nemenila, preto nebolo potrebne spustat `prisma validate` ani `prisma generate`.
- Spustene `npm.cmd run build`.
- Build presiel uspesne.

Poznamka:

- Real-time obnovovanie stavu nie je v tejto faze implementovane; pouziva sa manualne obnovenie stranky.

## 2026-05-13: Uprava loga pred dalsou fazou

Rozsah:

- Dodane logo zo suboru `ChatGPT Image 13. 5. 2026, 09_44_34.png` bolo skopirovane do `public/images/restaurant/logo-jasterka-wide.png`.
- Header pouziva novy siroky logo asset namiesto povodneho maleho stvorcoveho zobrazenia.
- Textova cast brandu v headeri ostava viditelna od `sm` breakpointu, na mobile je priestor prioritne pre logo a ovladanie.

Overenie:

- Spustene `npm.cmd run build`.
- Build presiel uspesne.

## 2026-05-13: Faza 10 kuchynsky panel

Rozsah:

- Stranka `/kuchyna` je napojena na klientsky `KitchenBoard`.
- Objednavky su rozdelene do stlpcov `Nove`, `Prijate` a `Pripravuje sa`.
- Board obnovuje objednavky cez `/api/orders` kazdych 10 sekund a ma aj manualne tlacidlo `Obnovit`.
- Pri novej objednavke sa zobrazi vizualne upozornenie.
- `KitchenOrderCard` zobrazuje cislo objednavky, cas, typ, kod, zakaznika, telefon, adresu pri rozvoze, platbu, poznamku, celkovu sumu a polozky rozdelene podla pracoviska.
- Doplnene akcie:
  - `Prijat 25/35/45/60 min`
  - `Zacat pripravu`
  - `Pripravene na odber`
  - `Odovzdane rozvozu`
  - `Odmietnut`
  - zakladne `Tlacit` cez `window.print()`
- Server actions pre objednavky teraz vracaju `{ ok, message }` a revaliduju aj sledovanie objednavky.
- `/api/orders` vracia serializovane DTO bez Prisma Decimal/Date objektov.

Overenie:

- Prisma schema sa nemenila, preto nebolo potrebne spustat `prisma validate` ani `prisma generate`.
- Spustene `npm.cmd run build`.
- Build presiel uspesne.

Poznamka:

- Zvukove upozornenie este nie je doplnene; aktualne je pripravene vizualne upozornenie a polling.

## 2026-05-13: Faza 11 admin

Rozsah:

- Upraveny zaklad admin panelu bez velkeho refactoru.
- `AdminSidebar` ma citatelne slovenske texty.
- `AdminTable` ma zakladny empty state.
- Dashboard zobrazuje objednavky dnes, trzby dnes, vsetky objednavky, pocet jedal, rozvozy, osobne odbery, nove rezervacie a vypredane polozky.
- Admin objednavky zobrazia cas, cislo, kod, zakaznika, typ, stav, pocet poloziek, sumu a zakladny detail.
- Pri objednavkach pripravenych na odber alebo na ceste je dostupna jednoducha akcia `Dokoncit`.
- Admin jedla zobrazia kategoriu, cenu, gramaz, pracovisko a dostupnost.
- Admin denne menu zobrazi dnesne menu v prehladnych kartach.
- Admin rozvozove zony zobrazia poplatok, minimum, cas a poznamku.
- Admin rezervacie zobrazia kontakt, datum, cas, osoby, priestor, stav a jednoduche potvrdenie/odmietnutie pre nove rezervacie.

Overenie:

- Prisma schema sa nemenila, preto nebolo potrebne spustat `prisma validate` ani `prisma generate`.
- Prvy build pokus zlyhal na formularovej server action v `app/admin/(panel)/objednavky/page.tsx`, pretoze action vracala `{ ok, message }`, ale HTML formular ocakava `void`.
- Opravene minimalne cez lokalny server-action wrapper `submitStatus`.
- Opakovane spustene `npm.cmd run build`.
- Build presiel uspesne.

Poznamka:

- Admin editacne formulare este nie su implementovane; tato faza stabilizuje prehlady a zakladne status akcie.

## 2026-05-13: Uvodna stranka a doplnenie menu z aktualneho webu

Rozsah:

- Upravena navstevnicka homepage v `app/(public)/page.tsx`.
- V hero sekcii je pouzite nove siroke logo `public/images/restaurant/logo-jasterka-wide.png`.
- Homepage obsahuje navstevnicke CTA pre online objednavku, pizzu a rezervaciu.
- Doplnene sekcie pre rychle volby, benefity a informaciu o menu podla aktualneho webu.
- `prisma/seed.ts` bol precisteny a doplneny o pizze, pizza stangle, focaccio, vybrane jedla, prilohy, salaty, omacky a rozvozove zony podla aktualneho webu.
- Doplnene boli aj aktualne telefonne placeholder/nastavenia pre restauraciu a pizzeriu podla webu.

Overenie:

- Prisma schema sa nemenila, preto nebolo potrebne spustat `prisma validate` ani `prisma generate`.
- Prvy build pokus zlyhal na typovej inferencii helperu `option()` v `prisma/seed.ts`.
- Opravene minimalne explicitnym typom `MenuItemOptionType`.
- Opakovane spustene `npm.cmd run build`.
- Build presiel uspesne.

Poznamka:

- Seed nebol spusteny, pretoze v projekte aktualne nie je `.env` s `DATABASE_URL`.
- Ceny a menu boli prevzate ako seed podklad z aktualneho webu a pred produkciou ich treba potvrdit s prevadzkou.

## 2026-05-13: Spustenie databazy a seed dat

Rozsah:

- Vytvoreny lokalny `.env` z `.env.example` s `DATABASE_URL=postgresql://postgres:postgres@localhost:5432/jasterka`.
- Overene, ze lokalny PostgreSQL bezi na porte 5432.
- Zistene, ze povodne placeholder prihlasenie `user:password` nebolo platne.
- Vytvorena databaza `jasterka`.
- Spustene `prisma db push`, databaza je zosynchronizovana so schema.
- Spustene `npm.cmd run prisma:seed` mimo sandboxu, seed prebehol uspesne.
- Restartovany Next.js dev server na porte 3001, aby nacital novy `.env`.

Overenie:

- `http://localhost:3001/menu` obsahuje seednute polozky `Rezeň JAŠTERKA XXL` a `Černohorský`.
- `http://localhost:3001/pizza` obsahuje `Pizza Jašterka` a `Pizza štangle`.
- Homepage obsahuje `logo-jasterka-wide.png`.

Poznamka:

- Automaticky `prisma generate` pocas `db push` narazil na Windows rename lock v `node_modules/.prisma`, ale samotny `db push` skoncil uspesne a seed prebehol.

## 2026-05-13: Faza 12 rozvozovy panel

Rozsah:

- Doplnene nacitanie rozvozovych objednavok cez `getDeliveryOrders()`.
- Stranka `/rozvoz` je rozdelena na stlpce `Pripravene na rozvoz` a `Na ceste`.
- Vytvoreny komponent `DeliveryOrderCard`.
- Karta rozvozu zobrazuje cislo objednavky, cas, stav, zakaznika, telefon, adresu, zonu, platbu, poznamky, polozky a sumu.
- Pre stav `READY_FOR_PICKUP` je dostupna akcia `Prevziat na rozvoz`, ktora meni stav na `OUT_FOR_DELIVERY`.
- Pre stav `OUT_FOR_DELIVERY` je dostupna akcia `Dorucene`, ktora meni stav na `COMPLETED`.
- Pouzite existujuce server actions a existujuce povolene prechody stavov.

Overenie:

- Prisma schema sa nemenila, preto nebolo potrebne spustat `prisma validate` ani `prisma generate`.
- Spustene `npm.cmd run build`.
- Build presiel uspesne.

Poznamka:

- Rozvozovy panel je zatial server-rendered bez pollingu. Pri zmene stavu server action revaliduje `/rozvoz`.

## 2026-05-13: Faza 13 tlac objednavok

Rozsah:

- Vytvoreny `PrintableOrder` komponent pre tlacitelny layout objednavky.
- Vytvoreny klientsky `PrintButton` pre server-rendered stranky.
- Kuchynska karta podporuje tlac:
  - celej objednavky
  - kuchyne
  - pizze
  - rozvozu
- Rozvozova karta podporuje tlac rozvozoveho listka.
- `PrinterService` v `lib/printer.ts` bol precisteny na citatelne slovenske vystupy a podporuje celu objednavku, kuchynu, pizzu a rozvoz.
- Pri tejto faze boli opravene aj rozbite slovenske texty v kartach kuchyne a rozvozu.

Overenie:

- Prisma schema sa nemenila, preto nebolo potrebne spustat `prisma validate` ani `prisma generate`.
- Prvy build pokus zlyhal na `/rozvoz`, pretoze server component posielal `onClick` do client `Button`.
- Opravene minimalne cez novy klientsky `PrintButton`.
- Opakovane spustene `npm.cmd run build`.
- Build presiel uspesne.

Poznamka:

- Tlac stale pouziva `window.print()`. Napojenie termotlaciarne je pripravene cez `PrinterService`, ale nie je implementovane.

## 2026-05-13: Faza 14 rezervacie

Rozsah:

- Verejna stranka `/rezervacia` ma funkcny klientsky rezervacny formular.
- Formular obsahuje meno, telefon, e-mail, datum, cas, pocet osob, typ priestoru, ucel rezervacie a poznamku.
- Rezervacia sa odosiela cez `/api/reservations`.
- API vracia `reservationId` po uspesnom vytvoreni.
- Opravene slovenske texty v rezervacnej service vrstve, API route a server action subore.
- Po uspesnom odoslani sa formular vycisti a zobrazi potvrdenie.

Overenie:

- Prisma schema sa nemenila, preto nebolo potrebne spustat `prisma validate` ani `prisma generate`.
- Spustene `npm.cmd run build`.
- Build presiel uspesne.
- Spusteny smoke test cez `POST /api/reservations`.
- Smoke test vytvoril rezervaciu s `RESERVATION_OK=True`.

Poznamka:

- Testovacia rezervacia `Test Rezervacia` bola vlozena do lokalnej databazy.

## 2026-05-13: Faza 15 admin dostupnost jedal

Rozsah:

- Do `menu-service` bola doplnena funkcia `updateMenuItemAvailability`.
- Do admin actions bola doplnena `updateMenuItemAvailabilityAction`.
- Admin stranka `/admin/jedla` zobrazuje akciu na prepnutie stavu jedla:
  - `Oznacit vypredane`
  - `Oznacit dostupne`
- Po zmene dostupnosti sa revaliduje admin jedal, verejne menu a pizza.
- Opravene slovenske texty v dotknutom admin action subore a admin stranke jedal.

Overenie:

- Prisma schema sa nemenila, preto nebolo potrebne spustat `prisma validate` ani `prisma generate`.
- Build najprv opakovane narazal na `Too many database connections opened` pocas statickeho prerenderu databazovych stranok.
- Postupne boli ako dynamicke oznacene databazove/prevadzkove stranky:
  - `/objednat`
  - `/kontakt`
  - `/pizza`
  - `/menu`
  - `/denne-menu`
  - `/kuchyna`
  - `/rozvoz`
- Opakovane spustene `npm.cmd run build`.
- Build presiel uspesne.

Poznamka:

- Dynamicke renderovanie je vhodne pre tieto stranky, pretoze citaju aktualne data z databazy a prevadzkove panely nemaju byt staticky generovane.

## 2026-05-13: Faza 16 admin uprava denneho menu

Rozsah:

- Doplnena server-side funkcia `upsertDailyMenu()` v `daily-menu-service`.
- Doplnena admin server action `updateDailyMenuAction`.
- Admin stranka `/admin/denne-menu` uz nie je iba read-only nahlad.
- Stranka obsahuje jednoduchy formular na datum, publikovanie, polievku a tri menu polozky.
- Pri menu polozkach je mozne upravit nazov, popis, cenu, alergeny a stav `Vypredane`.
- Po ulozeni sa revaliduje admin denne menu, verejne denne menu a homepage.

Overenie:

- Prisma schema sa nemenila, preto nebolo potrebne spustat `prisma validate` ani `prisma generate`.
- Spustene `npm.cmd run build`.
- Build presiel uspesne.

Poznamka:

- Formular je zamerne jednoduchy server-rendered zaklad. Pokrocile UX prvky pre planovanie tyzdna a duplikovanie predchadzajuceho dna ostavaju na dalsiu samostatnu fazu.

## 2026-05-13: Faza 17 admin uprava rozvozovych zon

Rozsah:

- Doplnena service funkcia `getDeliveryZones()` pre admin prehlad vsetkych zon.
- Doplnena service funkcia `updateDeliveryZone()` na upravu existujucej zony.
- Doplnena admin server action `updateDeliveryZoneAction`.
- Stranka `/admin/rozvozove-zony` uz zobrazuje editovatelne karty namiesto read-only tabulky.
- Pri kazdej zone je mozne upravit cenu dopravy, minimalnu objednavku, odhadovany cas dorucenia, poznamku a aktivny stav.
- Po ulozeni sa revaliduje admin stranka rozvozovych zon a checkout `/objednat`.
- Popri uprave boli opravene citatelne slovenske chyby v `validateDeliveryZone()`.

Overenie:

- Prisma schema sa nemenila, preto nebolo potrebne spustat `prisma validate` ani `prisma generate`.
- Spustene `npm.cmd run build`.
- Build presiel uspesne.

Poznamka:

- Faza zatial neupravuje vytvaranie novych zon ani mazanie zon. Tie je vhodne riesit samostatne, aby sa nezasiahlo do objednavok naviazanych na existujuce zony.

## 2026-05-13: Faza 18 admin nastavenia prevadzky

Rozsah:

- Precisteny `settings-service` a opravene citatelne slovenske fallback hodnoty.
- Doplnena service funkcia `updateRestaurantSettings()` na idempotentny upsert hodnot v `RestaurantSetting`.
- Doplnena admin server action `updateRestaurantSettingsAction`.
- Stranka `/admin/nastavenia` uz nie je staticky nahlad.
- Admin vie upravit nazov prevadzky, adresu, telefon restauracie, telefon pizzerie, popis webu a priemerny cas pripravy.
- Admin vie zapnut alebo vypnut online objednavky, rozvoz a osobny odber.
- Po ulozeni sa revaliduje admin nastavenia, homepage, kontakt a checkout.

Overenie:

- Prisma schema sa nemenila, preto nebolo potrebne spustat `prisma validate` ani `prisma generate`.
- Spustene `npm.cmd run build`.
- Build presiel uspesne.

Poznamka:

- Tato faza neriesi sviatky, specialne otvaracie hodiny ani socialne siete. Tie je vhodne doplnit samostatne.

## 2026-05-13: Stabilizacia Prisma pripojeni v dev rezime

Problem:

- Pri otvoreni `/rozvoz` vznikla runtime chyba `Too many database connections opened`.
- Chyba vznikala pri volani `getDeliveryOrders()` cez Prisma `order.findMany()`.

Oprava:

- Upraveny `lib/prisma.ts`.
- Prisma klient je teraz ulozeny cez `globalThis` singleton, aby Next.js dev/Turbopack reloady nevytvarali nove klienty pri kazdom prehodnoteni modulu.
- Dev server bol restartovany na porte `3001`.
- Problem bol zapisany aj do `docs/ISSUES.md`.

Overenie:

- Spustene `npm.cmd run build`.
- Build presiel uspesne.
- `GET http://localhost:3001/rozvoz` vratil `200`.
- Odpoved neobsahovala chybu `Too many database connections`.

## 2026-05-13: Stabilizacia hydration warningu z browser atributov

Problem:

- V dev konzole sa objavil hydration warning.
- Rozdiely boli sposobene atributmi `bis_register`, `bis_skin_checked` a `__processed_...`, ktore aplikacia negeneruje.

Oprava:

- Do `app/layout.tsx` bol doplneny `suppressHydrationWarning` na `<html>` a `<body>`.
- Problem bol zapisany do `docs/ISSUES.md`.

Overenie:

- Spustene `npm.cmd run build`.
- Build presiel uspesne.

Poznamka:

- Atributy pravdepodobne doplna browser extension alebo bezpecnostny doplnok. Ak by sa warning objavil znova hlbsie v strome, treba testovat v prehliadaci bez rozsireni.

### Doplnenie

- `suppressHydrationWarning` nestacil, pretoze externy doplnok pridaval atributy aj hlbsie v DOM strome.
- Do `app/layout.tsx` bol doplneny `beforeInteractive` cleanup script cez `next/script`.
- Script pred hydrataciou odstrani iba zname externe atributy `bis_skin_checked`, `bis_register` a atributy zacinajuce `__processed_`.
- Opakovane spustene `npm.cmd run build`.
- Build presiel uspesne.

### Korekcia

- Cleanup script bol odstraneny, pretoze sam vytvaral React console error o `<script>` v renderovanom komponente.
- `suppressHydrationWarning` ostal na root elementoch.

## 2026-05-13: Stabilizacia Server to Client dat na menu strankach

Problem:

- Na `/menu` sa objavila chyba `Only plain objects can be passed to Client Components from Server Components`.
- Prisma `Decimal` hodnoty sa posielali do klientského `MenuItemCard`.

Oprava:

- `app/(public)/menu/page.tsx` serializuje jedla pred odovzdanim do client komponentu.
- `app/(public)/pizza/page.tsx` robi rovnaku serializaciu pre pizze.
- Cena sa konvertuje z Prisma `Decimal` na `number`.
- Do `MenuItemCard` sa neposielaju nested Prisma polia, ktore karta nepotrebuje.

Overenie:

- Spustene `npm.cmd run build`.
- Build presiel uspesne.
- Ciste otvorenie `/menu` v in-app browseri neukazalo nove console `error` ani `warn`.
- Ciste otvorenie `/pizza` v in-app browseri neukazalo nove console `error` ani `warn`.

## 2026-05-13: Priprava repozitara pre GitHub a Vercel

Rozsah:

- Doplnene `README.md` so stackom, spustenim, env premennymi, routami a poznamkou k fotkam.
- Upraveny `.gitignore`, aby `.env` ostal ignorovany, ale `.env.example` sa commitoval.
- Overene, ze `.env` je ignorovany a `.env.example` je sledovatelny.
- Spustene `npm.cmd run build`.
- Build presiel uspesne.
- Vetva bola premenovana na `main`.
- Vytvoreny prvy lokalny commit `899c8e8 Initial Jašterka restaurant app`.

Blokery pre publikovanie:

- Lokalne nie je dostupny GitHub CLI `gh`.
- GitHub konektor vratil chybu `token_invalidated`, treba sa znova prihlasit.
- Git remote zatial nie je nastaveny.
- Lokalne nie je dostupny Vercel CLI.

Dalsi krok:

- Prihlasit GitHub konektor alebo dodat URL prazdneho GitHub repozitara.
- Nasledne nastavit `origin` a pushnut vetvu `main`.
- Potom napojit repozitar na Vercel a nastavit produkcne env premenne.

## 2026-05-13: GitHub to Vercel automaticke deploye

Rozsah:

- Otestovane doplnky GitHub, Vercel a Supabase.
- GitHub konektor vidi repo `jozinko6/jasterka-hlohovec-app` aj `jozinko6/jasterka`.
- Vercel projekt `jasterka` je napojeny na GitHub repo `jozinko6/jasterka`.
- Lokalne bol pridany remote `vercel` na `https://github.com/jozinko6/jasterka.git`.
- Historia lokalneho projektu a Vercel-linked repozitara bola zosuladena cez merge commit, bez force pushu.
- Pôvodne repo `jozinko6/jasterka-hlohovec-app` ostalo ako remote `github-hlohovec`.
- `origin` teraz smeruje na Vercel-linked repo `jozinko6/jasterka`.
- Buduce lokalne zmeny staci commitnut a pushnut na `origin/main`; Vercel ich automaticky deployne.

Overenie:

- Push na `jozinko6/jasterka` spustil Vercel deployment `dpl_BV8KA5iuEuAaPEy9jRxvfZwYYoMi`.
- Deployment skoncil stavom `READY`.
- Produkcne aliasy:
  - `https://jasterka.vercel.app`
  - `https://jasterka-jozinko6s-projects.vercel.app`
  - `https://jasterka-git-main-jozinko6s-projects.vercel.app`

Poznamka:

- Supabase konektor funguje. Existujuci Supabase projekt `jozinko6's Project` je v regione `eu-north-1`, ale je v stave `INACTIVE`.
