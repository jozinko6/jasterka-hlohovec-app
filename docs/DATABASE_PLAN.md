# Database Plan

Tento dokument navrhuje databázové entity. Zmeny v Prisma schéme sa majú robiť až po schválení plánu a po tom, čo projekt úspešne builduje.

Potrebné entity:

- User
- Category
- MenuItem
- MenuItemOption
- DailyMenu
- DeliveryZone
- Order
- OrderItem
- OrderItemOption
- OrderStatusHistory
- Reservation
- GalleryImage
- OpeningHour
- RestaurantSetting
- NotificationLog

Enumy:

- `UserRole`: `ADMIN`, `MANAGER`, `KITCHEN`, `DELIVERY`
- `KitchenStation`: `KITCHEN`, `PIZZA`, `BAR`, `DELIVERY`
- `OrderType`: `PICKUP`, `DELIVERY`
- `OrderStatus`: `NEW`, `ACCEPTED`, `PREPARING`, `READY_FOR_PICKUP`, `OUT_FOR_DELIVERY`, `COMPLETED`, `CANCELLED`, `REJECTED`
- `PaymentMethod`: `CASH`, `CARD_ON_DELIVERY`, `ONLINE_CARD`
- `PaymentStatus`: `PENDING`, `PAID`, `FAILED`, `REFUNDED`
- `ReservationStatus`: `NEW`, `CONFIRMED`, `REJECTED`, `CANCELLED`

Pozor:

- Prisma relations musia byť obojstranné.
- Seed musí byť idempotentný.
- Pri Decimal v seede používaj `Prisma.Decimal` alebo stringy podľa správnej Prisma syntaxe.
- Nepoužívaj neoverené enum hodnoty.
