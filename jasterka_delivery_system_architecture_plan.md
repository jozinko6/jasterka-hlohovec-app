# Jašterka Delivery System – Architektúra a roadmap

# Vízia projektu

Cieľom nie je iba klasický online objednávkový systém.

Projekt smeruje k:

> inteligentnému lokálnemu delivery operačnému systému

pre:
- Reštauráciu Jašterka Hlohovec
- vlastných kuriérov
- externých kuriérov
- optimalizáciu trás
- rozvoz v štýle Wolt/Bolt
- výrazne nižšie poplatky než marketplace platformy

---

# Hlavné moduly systému

## 1. Zákaznícky systém

Používateľ vie:
- prezerať menu
- objednať jedlo
- zvoliť pickup alebo delivery
- sledovať stav objednávky
- vidieť ETA doručenia
- dostávať notifikácie

---

## 2. Kuchynský systém

Kuchyňa vidí:
- nové objednávky
- časovače
- rozdelenie podľa staníc
- rozvozové objednávky
- pickup objednávky
- batch objednávky

Kuchyňa môže:
- prijať objednávku
- meniť stav
- označiť pripravené
- odovzdať kuriérovi

---

## 3. Courier systém

Kuriér môže:
- prihlásiť sa
- rezervovať si smenu
- prepnúť ONLINE/OFFLINE
- prijímať objednávky
- navigovať sa cez Google Maps
- potvrdiť pickup
- potvrdiť doručenie
- vidieť earnings

---

## 4. Dispatch systém

Dispatch engine rozhoduje:
- ktorý kuriér dostane objednávku
- podľa lokality
- podľa vozidla
- podľa vyťaženia
- podľa vzdialenosti
- podľa aktívnej smeny

Neskôr:
- batching
- multi-order delivery
- optimalizácia trás

---

# Typy kuriérov

## Interný kuriér

- zamestnanec reštaurácie
- fixná mzda
- stabilné smeny
- firemné auto

---

## Externý kuriér

- gig economy model
- prihlasuje sa na smeny
- berie objednávky podľa dostupnosti
- platba za rozvoz

---

# Typy dopravy

## Bicycle courier

Použitie:
- centrum Hlohovca
- krátke trasy
- menšie objednávky

Pravidlá:
- max radius
- max váha objednávky
- max počet objednávok

Výhody:
- nízke náklady
- rýchlosť
- eco
- jednoduché parkovanie

---

## Car courier

Použitie:
- okolité obce
- väčšie objednávky
- batching

Oblasti:
- Leopoldov
- Šulekovo
- Madunice
- Červeník
- Koplotovce
- Sasinkovo
- ďalšie obce

---

# Roadmap implementácie

# FÁZA 1 – základný rozvoz

Cieľ:
Funkčný interný rozvoz.

Implementácia:
- delivery orders
- delivery statuses
- courier panel
- priradenie kuriéra ručne
- základné ETA
- Google Maps link

Bez:
- batching
- AI dispatch
- shift systému

---

# FÁZA 2 – courier accounts

Nové entity:
- Courier
- CourierVehicle
- CourierShift

Funkcie:
- registrácia kuriéra
- login
- online/offline
- rezervácia smien
- dostupnosť

---

# FÁZA 3 – dispatch engine

Systém automaticky:
- vyberie vhodného kuriéra
- podľa zóny
- podľa vozidla
- podľa vyťaženia
- podľa vzdialenosti

Priority:
1. bicykel v Hlohovci
2. auto mimo mesta
3. najbližší online kuriér

---

# FÁZA 4 – Google Maps integrácia

Použité APIs:

## Directions API
- navigácia
- trasy
- optimalizované waypointy

## Distance Matrix API
- ETA
- vzdialenosti
- traffic estimates

## Places API
- validácia adries

Funkcie:
- ETA zákazníkovi
- ETA kuriérovi
- optimalizovaná trasa
- navigácia jedným klikom

---

# FÁZA 5 – batching

Systém začne:
- spájať objednávky
- optimalizovať poradie doručenia
- minimalizovať kilometre

Príklad:
2 objednávky v centre Hlohovca → jeden bicykel.

---

# FÁZA 6 – smart dispatch AI

Budúce možnosti:
- predikcia trafficu
- predikcia dopytu
- dynamické bonusy
- inteligentný balancing kuriérov
- peak hour optimization

---

# Návrh databázových entít

# Courier

```txt
id
name
phone
email
vehicleType
isOnline
rating
isApproved
createdAt
```

---

# CourierVehicleType

Enum:

```txt
BICYCLE
CAR
SCOOTER
```

---

# CourierShift

```txt
id
courierId
startTime
endTime
status
maxDeliveries
```

---

# DeliveryTask

```txt
id
orderId
courierId
status
pickupTime
deliveredTime
estimatedDistanceKm
estimatedMinutes
```

---

# RouteBatch

```txt
id
courierId
orders
optimizedOrder
estimatedDistance
estimatedMinutes
```

---

# DeliveryZone rozšírenia

Nové polia:

```txt
preferredVehicle
maxBatchSize
maxRadiusKm
```

---

# Order rozšírenia

Nové polia:

```txt
courierId
deliveryTaskId
estimatedDeliveryTime
actualDeliveryTime
deliveryDistanceKm
```

---

# Courier aplikácia

Prvá verzia:
- PWA
- Next.js
- mobile-first

Neskôr:
- React Native / Expo

---

# Courier dashboard

Kuriér vidí:
- ONLINE/OFFLINE
- dnešné earnings
- aktívnu trasu
- čakajúce objednávky
- mapu
- navigáciu

---

# Push notifikácie

Budúce technológie:
- Firebase Cloud Messaging
- Web Push
- Expo Notifications

Notifikácie:
- nová objednávka
- pickup ready
- route updated
- batch assigned

---

# Ekonomický model

# Pre majiteľa

Výhody:
- nižšie fee než Wolt/Bolt
- vlastná zákaznícka databáza
- vlastné promo akcie
- vlastné delivery rules
- nižšie prevádzkové náklady

---

# Pre kuriéra

Model:

```txt
fix za objednávku
+
km bonus
+
batch bonus
+
peak hour bonus
```

---

# Príklad odmien

## Bicycle courier

- 2 € pickup
- +0.40 €/km
- +1 € batch bonus

---

## Car courier

- 3 € pickup
- +0.55 €/km
- fuel compensation

---

# Peak bonus

17:00–20:00:

```txt
+20 %
```

---

# Courier rating systém

Metriky:
- punctuality
- acceptance rate
- customer rating
- completion rate

Lepší kuriéri:
- dostávajú priority
- lepšie bonusy
- lepšie smeny

---

# Odporúčaná technická architektúra

## Frontend
- Next.js App Router
- Tailwind CSS
- Zustand

---

## Backend
- Prisma
- PostgreSQL
- Server Actions

---

## Maps
- Google Maps APIs

---

## Real-time
Budúcnosť:
- Pusher
- Ably
- Supabase Realtime
- WebSockets

Začiatok:
- polling

---

# Dôležitá stratégia implementácie

NEZAČÍNAŤ:
- AI dispatchingom
- batchingom
- machine learningom

ZAČAŤ:
1. stabilný ordering systém
2. základný courier panel
3. jednoduché delivery assignment
4. Google Maps ETA
5. až potom optimization

---

# Odporúčaný ďalší krok pre aktuálny projekt

Aktuálne sa má implementovať:

1. moderný homepage shell
2. menu UI
3. pizza UI
4. cart system
5. checkout
6. základný kitchen panel
7. základný courier panel

Až potom:
- dispatching
- smart routing
- batching
- courier economy
- advanced maps

