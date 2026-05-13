import {
  GalleryCategory,
  KitchenStation,
  MenuItemOptionType,
  PrismaClient,
  UserRole,
} from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const categories = [
  { name: "Denné menu", slug: "denne-menu", sortOrder: 10 },
  { name: "Pizza", slug: "pizza", sortOrder: 20 },
  { name: "Pizza štangle", slug: "pizza-stangle", sortOrder: 25 },
  { name: "Focaccio", slug: "focaccio", sortOrder: 26 },
  { name: "Polievky", slug: "polievky", sortOrder: 30 },
  { name: "Kuracie jedlá", slug: "kuracie-jedla", sortOrder: 40 },
  { name: "Bravčové jedlá", slug: "bravcove-jedla", sortOrder: 50 },
  { name: "Hovädzie jedlá", slug: "hovadzie-jedla", sortOrder: 60 },
  { name: "Špeciality podniku", slug: "speciality-podniku", sortOrder: 70 },
  { name: "Medzinárodná kuchyňa", slug: "medzinarodna-kuchyna", sortOrder: 75 },
  { name: "Múčne jedlá", slug: "mucne-jedla", sortOrder: 78 },
  { name: "Misy pre 2 osoby", slug: "misy-pre-2-osoby", sortOrder: 80 },
  { name: "Syrové špeciality", slug: "syrove-speciality", sortOrder: 90 },
  { name: "Bezmäsité jedlá", slug: "bezmasite-jedla", sortOrder: 100 },
  { name: "Šaláty", slug: "salaty", sortOrder: 110 },
  { name: "Prílohy", slug: "prilohy", sortOrder: 120 },
  { name: "Šalátové prílohy", slug: "salatove-prilohy", sortOrder: 125 },
  { name: "Omáčky", slug: "omacky", sortOrder: 130 },
  { name: "Nápoje", slug: "napoje", sortOrder: 140 },
  { name: "Dezerty", slug: "dezerty", sortOrder: 150 },
];

const menuItems = [
  item("pizza", "Pizza Margerita", "Pomodoro, bazalka, syr", "530 g", "7.20", ["1", "7"], KitchenStation.PIZZA, true, true),
  item("pizza", "Pizza Šunková", "Pomodoro, šunka, syr", "580 g", "7.90", ["1", "7"], KitchenStation.PIZZA),
  item("pizza", "Pizza Salámová", "Pomodoro, salám, syr", "580 g", "7.90", ["1", "7"], KitchenStation.PIZZA),
  item("pizza", "Pizza Šampiňónová", "Pomodoro, šunka, šampiňóny, syr", "650 g", "7.90", ["1", "7"], KitchenStation.PIZZA),
  item("pizza", "Pizza Študentská", "Pomodoro, šunka, kukurica, syr", "630 g", "7.90", ["1", "7"], KitchenStation.PIZZA),
  item("pizza", "Pizza Hawai", "Pomodoro, šunka, ananás, syr", "630 g", "7.90", ["1", "7"], KitchenStation.PIZZA),
  item("pizza", "Pizza Quatro Formaggi", "Pomodoro, niva, údený syr, mozzarella, eidam", "720 g", "9.00", ["1", "7"], KitchenStation.PIZZA, true),
  item("pizza", "Pizza Provinciále", "Pomodoro, šunka, kukurica, šampiňóny, feferóny, slanina, syr", "680 g", "8.40", ["1", "7"], KitchenStation.PIZZA),
  item("pizza", "Pizza Gazdovská", "Pomodoro, salám, klobása, slanina, cibuľa, feferóny, syr", "710 g", "8.80", ["1", "7"], KitchenStation.PIZZA, true),
  item("pizza", "Pizza Diavola", "Pomodoro, šunka, pikantný salám, chilli, paprika, syr", "680 g", "8.30", ["1", "7"], KitchenStation.PIZZA),
  item("pizza", "Pizza Pikante", "Pomodoro, pikantný salám, chilli, cibuľa, syr", "630 g", "8.30", ["1", "7"], KitchenStation.PIZZA),
  item("pizza", "Pizza Vegetariánska", "Pomodoro, šampiňóny, kukurica, brokolica, paradajky, olivy, syr", "710 g", "8.50", ["1", "7"], KitchenStation.PIZZA),
  item("pizza", "Pizza Špek", "Pomodoro, šunka, kukurica, slanina, tavený syr, syr", "650 g", "8.40", ["1", "7"], KitchenStation.PIZZA),
  item("pizza", "Pizza Talianská", "Pomodoro, paradajky, prosciutto, rucola, parmezán, syr", "580 g", "9.50", ["1", "7"], KitchenStation.PIZZA),
  item("pizza", "Pizza Tuniaková", "Pomodoro, tuniak, cibuľa, olivy, syr", "630 g", "8.40", ["1", "4", "7"], KitchenStation.PIZZA),
  item("pizza", "Pizza Hermelínová", "Pomodoro, šunka, hermelín, syr, brusnicová omáčka", "650 g", "8.60", ["1", "7"], KitchenStation.PIZZA),
  item("pizza", "Pizza Jašterka", "Pomodoro, kuracie mäso, niva, hermelín, rucola, syr, sweet chilli omáčka", "710 g", "9.90", ["1", "7"], KitchenStation.PIZZA, true, true),

  item("pizza-stangle", "Pizza štangle s dresingom", "Pizza štangle s dresingom", "250 g", "4.50", ["1", "3", "7"], KitchenStation.PIZZA),
  item("pizza-stangle", "Pizza štangle syrové", "Pomodoro, syr", "450 g", "7.20", ["1", "7"], KitchenStation.PIZZA),
  item("pizza-stangle", "Pizza štangle šunkové", "Pomodoro, šunka, syr", "470 g", "7.40", ["1", "7"], KitchenStation.PIZZA),
  item("pizza-stangle", "Pizza štangle slaninové", "Pomodoro, slanina, údený syr", "470 g", "7.80", ["1", "7"], KitchenStation.PIZZA),
  item("pizza-stangle", "Pizza štangle nivové", "Pomodoro, slanina, niva", "470 g", "8.00", ["1", "7"], KitchenStation.PIZZA),
  item("pizza-stangle", "Pizza štangle gazdovské", "Pomodoro, slanina, klobása, kukurica, syr", "500 g", "8.60", ["1", "7"], KitchenStation.PIZZA),
  item("focaccio", "Focaccio s kuracím mäsom", "Dresing, zelenina, kuracie mäso", "2 ks / 500 g", "8.20", ["1", "3", "7"], KitchenStation.PIZZA),
  item("focaccio", "Focaccio s prosciuttom", "Dresing, šalát, mozzarella, prosciutto", "2 ks / 480 g", "9.30", ["1", "3", "7"], KitchenStation.PIZZA),

  item("polievky", "Hráškový krém s krutónmi", "Alergény: obilniny, mlieko", "0,33 l", "3.50", ["1", "7"], KitchenStation.KITCHEN),
  item("polievky", "Tekvicová Hokaido s krutónmi", "Alergény: obilniny, mlieko", "0,33 l", "3.50", ["1", "7"], KitchenStation.KITCHEN),
  item("kuracie-jedla", "Černohorský kurací rezeň", "Zemiakové cestíčko", "150 g", "9.50", ["1", "3"], KitchenStation.KITCHEN, false, true),
  item("kuracie-jedla", "Prsia v strúhanke", "Kuracie prsia v strúhanke", "150 g", "8.00", ["1", "3"], KitchenStation.KITCHEN),
  item("kuracie-jedla", "Prsia v cestíčku", "Kuracie prsia v cestíčku", "150 g", "8.00", ["1", "3"], KitchenStation.KITCHEN),
  item("kuracie-jedla", "Zapekané prsia s ananásom", "Šunka, syr, ananás", "150 g", "8.50", ["1", "7"], KitchenStation.KITCHEN),
  item("kuracie-jedla", "Prsia s nivovou omáčkou", "Kuracie prsia s nivovou omáčkou", "150 g", "8.50", ["7"], KitchenStation.KITCHEN),
  item("kuracie-jedla", "Plnené prsia", "Šunka, syr", "150 g", "9.50", ["1", "3", "7"], KitchenStation.KITCHEN),
  item("hovadzie-jedla", "Sviečkové medailónky", "3 ks hovädzích medailónkov", "200 g", "12.00", ["1", "10"], KitchenStation.KITCHEN),
  item("hovadzie-jedla", "Hovädzí steak s jemnou omáčkou", "Omáčky: nivová, syrová, dubáková alebo zo zeleného korenia", "200 g", "19.50", ["1", "7"], KitchenStation.KITCHEN, true),
  item("hovadzie-jedla", "Sviečková Stroganov", "Uhorka sterilizovaná, šampiňóny, smotana, horčica", "200 g", "13.00", ["7", "10"], KitchenStation.KITCHEN),
  item("bravcove-jedla", "Slovenský zákusok – vyprážaný rezeň", "Vyprážaný bravčový rezeň", "150 g", "8.50", ["1", "3"], KitchenStation.KITCHEN),
  item("bravcove-jedla", "Bačovský rezeň", "Šunka, syr, slanina", "150 g", "9.50", ["1", "3", "7"], KitchenStation.KITCHEN),
  item("bravcove-jedla", "Cigánska po našom s cesnakom", "Bravčové mäso s cesnakom", "150 g", "8.50", ["1", "10"], KitchenStation.KITCHEN),
  item("bravcove-jedla", "Černohorský rezeň", "Zemiakové cestíčko", "150 g", "9.50", ["1", "3"], KitchenStation.KITCHEN, false, true),
  item("bravcove-jedla", "Bravčové medailónky s plackami", "3 ks medailónky z bravčovej panenky, 3 ks placka, obloha", "150 g", "9.50", ["1", "3"], KitchenStation.KITCHEN),
  item("speciality-podniku", "Rezeň JAŠTERKA XXL", "Výber: kurací rezeň v cestíčku, kurací rezeň v zemiakovom cestíčku alebo vyprážaný bravčový rezeň", "200 g", "10.50", ["1", "3"], KitchenStation.KITCHEN, true, true),
  item("speciality-podniku", "Chrumkavý kurací rezeň", "Kuracie prsia, cornflakes", "150 g", "9.00", ["1", "3"], KitchenStation.KITCHEN, true),
  item("speciality-podniku", "Kačacie prsia so slivkovo-smotanovou omáčkou", "Kačacie prsia s jemnou omáčkou", "200 g", "13.50", ["7"], KitchenStation.KITCHEN),
  item("speciality-podniku", "Kuracie medailónky s plackami a syrovou omáčkou", "Kuracie medailónky, placky, obloha", "150 g", "9.50", ["1", "7"], KitchenStation.KITCHEN),
  item("speciality-podniku", "Kuracie medailónky s plackami a nivovou omáčkou", "Kuracie medailónky, placky, obloha", "150 g", "9.50", ["1", "7"], KitchenStation.KITCHEN),
  item("medzinarodna-kuchyna", "Mexické bravčové soté", "Mexická zelenina, chilli, kečup", "150 g", "8.50", [], KitchenStation.KITCHEN),
  item("medzinarodna-kuchyna", "Indické kuracie soté s ananásom na kari", "Ananás, biely vermut, kari, mandle", "150 g", "8.50", ["7", "8"], KitchenStation.KITCHEN),
  item("mucne-jedla", "Palacinky s džemom", "2 ks, šľahačka, čokoláda", "170 g", "6.00", ["1", "3", "7"], KitchenStation.KITCHEN),
  item("mucne-jedla", "Palacinky s nutelou", "Šľahačka, čokoláda, posypané orechmi", "170 g", "6.50", ["1", "3", "7", "8"], KitchenStation.KITCHEN),
  item("mucne-jedla", "Vafle Jašterka", "3 ks vafle, lesná zmes, vanilková zmrzlina, šľahačka", "170 g", "6.00", ["1", "3", "7", "8"], KitchenStation.KITCHEN),
  item("salaty", "Naša bomba", "Ľadový šalát, zelenina, olivy, syr, vyprážaný kurací rezeň, dresing", "350 g", "8.50", ["1", "3", "7"], KitchenStation.KITCHEN),
  item("salaty", "Šalát Jašterka", "Ľadový šalát, zelenina, kuracie nugetky v cornflakesoch, dressing podľa ponuky", "350 g", "8.50", ["1", "3"], KitchenStation.KITCHEN, false, true),
  item("salaty", "Šalát s grilovaným enciánom", "Ľadový šalát, zelenina, encián, dresing", "350 g", "8.00", ["7"], KitchenStation.KITCHEN),
  item("salaty", "Šalát Cézar", "Ľadový šalát, zelenina, kuracie prsia, slaninka, šampiňóny, syr a krutóny", "350 g", "8.50", ["1", "7"], KitchenStation.KITCHEN),
  item("prilohy", "Varené zemiaky s maslom a petržlenovou vňaťkou", "Varené zemiaky", "200 g", "2.50", ["7"], KitchenStation.KITCHEN),
  item("prilohy", "Opekané zemiaky", "Opekané zemiaky", "200 g", "2.50", [], KitchenStation.KITCHEN),
  item("prilohy", "Hranolky", "Zemiakové hranolky", "200 g", "2.50", [], KitchenStation.KITCHEN),
  item("prilohy", "Krokety", "Zemiakové krokety", "200 g", "2.50", [], KitchenStation.KITCHEN),
  item("prilohy", "Americké zemiaky", "Americké zemiaky", "200 g", "2.50", [], KitchenStation.KITCHEN),
  item("prilohy", "Zemiaková kaša", "Zemiaková kaša", "200 g", "2.50", ["7"], KitchenStation.KITCHEN),
  item("prilohy", "Dusená ryža", "Dusená ryža", "150 g", "2.50", [], KitchenStation.KITCHEN),
  item("omacky", "Horčica", "Horčica", "25 g", "1.00", ["10"], KitchenStation.KITCHEN),
  item("omacky", "Kečup", "Kečup", "50 g", "1.50", [], KitchenStation.KITCHEN),
  item("omacky", "Tatárska omáčka", "Tatárska omáčka", "50 g", "1.50", ["7"], KitchenStation.KITCHEN),
  item("salatove-prilohy", "Kapustový šalát", "Kapustový šalát", "150 g", "2.50", [], KitchenStation.KITCHEN),
  item("salatove-prilohy", "Uhorka sterilizovaná", "Sterilizovaná uhorka", "120 g", "1.50", [], KitchenStation.KITCHEN),
  item("salatove-prilohy", "Kapusta kvasená", "Kvasená kapusta", "120 g", "2.00", [], KitchenStation.KITCHEN),
  item("salatove-prilohy", "Sezónny letný šalát", "Rajčinový, uhorkový alebo miešaný", "150 g", "2.50", [], KitchenStation.KITCHEN),
  item("salatove-prilohy", "Šopský miešaný šalát so syrom", "Miešaný šalát so syrom", "150 g", "4.00", ["7"], KitchenStation.KITCHEN),
  item("omacky", "Dressing", "Americký, bylinkový, cesnakový, francúzsky, syrový, pikantný, jogurtový alebo tatárska omáčka", "50 g", "1.50", ["7"], KitchenStation.KITCHEN),
  item("napoje", "Coca-Cola", "Nealkoholický nápoj", "0,5 l", "2.20", [], KitchenStation.BAR),
  item("napoje", "Kofola", "Nealkoholický nápoj", "0,5 l", "2.00", [], KitchenStation.BAR),
  item("napoje", "Minerálka", "Perlivá alebo neperlivá minerálna voda", "0,5 l", "1.50", [], KitchenStation.BAR),
  item("napoje", "Espresso", "Káva espresso", "7 g", "2.00", [], KitchenStation.BAR),
];

const pizzaOptions = [
  option("Šampiňóny", "1.00"),
  option("Kukurica", "1.00"),
  option("Ananás", "1.00"),
  option("Brokolica", "1.00"),
  option("Olivy", "1.00"),
  option("Cibuľa", "1.00"),
  option("Paprika", "1.00"),
  option("Paradajky", "1.00"),
  option("Feferóny", "1.00"),
  option("Rucola", "1.00"),
  option("Vajce", "1.00"),
  option("Šunka", "1.30"),
  option("Salám", "1.30"),
  option("Pikantný salám", "1.30"),
  option("Klobása", "1.30"),
  option("Slanina", "1.30"),
  option("Kuracie mäso", "1.50"),
  option("Mozzarella", "1.80"),
  option("Niva", "1.80"),
  option("Údený syr", "1.80"),
  option("Hermelín", "1.80"),
  option("Tuniak", "2.00"),
  option("Prosciutto", "2.00"),
  option("Parmezán", "2.50"),
  option("Bez cibule", "0.00", MenuItemOptionType.REMOVE_INGREDIENT),
  option("Bez olív", "0.00", MenuItemOptionType.REMOVE_INGREDIENT),
  option("Bez cesnaku", "0.00", MenuItemOptionType.REMOVE_INGREDIENT),
];

const deliveryZones = [
  { name: "Hlohovec", slug: "hlohovec", deliveryFee: "1.50", minimumOrderAmount: "0.00", estimatedMinutes: 35 },
  { name: "Šulekovo", slug: "sulekovo", deliveryFee: "2.00", minimumOrderAmount: "20.00", estimatedMinutes: 45 },
  { name: "Leopoldov", slug: "leopoldov", deliveryFee: "2.00", minimumOrderAmount: "20.00", estimatedMinutes: 45 },
  { name: "Koplotovce", slug: "koplotovce", deliveryFee: "3.00", minimumOrderAmount: "20.00", estimatedMinutes: 50 },
  { name: "Červeník", slug: "cervenik", deliveryFee: "3.00", minimumOrderAmount: "20.00", estimatedMinutes: 50 },
  { name: "Bojničky", slug: "bojnicky", deliveryFee: "3.00", minimumOrderAmount: "20.00", estimatedMinutes: 55 },
  { name: "Kľačany", slug: "klacany", deliveryFee: "4.00", minimumOrderAmount: "20.00", estimatedMinutes: 60 },
  { name: "Tepličky", slug: "teplicky", deliveryFee: "4.00", minimumOrderAmount: "20.00", estimatedMinutes: 60 },
  { name: "Dvorníky", slug: "dvorniky", deliveryFee: "4.00", minimumOrderAmount: "20.00", estimatedMinutes: 60 },
  { name: "Otrokovce", slug: "otrokovce", deliveryFee: "4.00", minimumOrderAmount: "20.00", estimatedMinutes: 60 },
  { name: "Trhovište", slug: "trhoviste", deliveryFee: "4.00", minimumOrderAmount: "20.00", estimatedMinutes: 60 },
  { name: "Sasinkovo", slug: "sasinkovo", deliveryFee: "4.50", minimumOrderAmount: "20.00", estimatedMinutes: 60 },
];

const settings = [
  ["restaurant_name", "Reštaurácia Jašterka Hlohovec"],
  ["restaurant_address", "Pribinova 378/17, Hlohovec"],
  ["ordering_enabled", "true"],
  ["delivery_enabled", "true"],
  ["pickup_enabled", "true"],
  ["average_preparation_minutes", "35"],
  ["restaurant_phone", "0944 154 114"],
  ["pizza_phone", "0949 401 505"],
  ["site_description", "Tradičná kuchyňa, pizza, denné menu a rozvoz v Hlohovci."],
] as const;

const galleryImages = [
  gallery("Reštaurácia", "/images/restaurant/hero-restaurant.jpg", GalleryCategory.INTERIOR, "Reštaurácia Jašterka Hlohovec", 10),
  gallery("Terasa", "/images/restaurant/terrace.jpg", GalleryCategory.TERRACE, "Letná terasa reštaurácie Jašterka", 20),
  gallery("Interiér", "/images/restaurant/interior.jpg", GalleryCategory.INTERIOR, "Interiér reštaurácie Jašterka", 30),
  gallery("Pizza Jašterka", "/images/pizza/pizza-jasterka.jpg", GalleryCategory.PIZZA, "Pizza Jašterka", 40),
  gallery("Špecialita podniku", "/images/menu/food-speciality.jpg", GalleryCategory.FOOD, "Špecialita podniku Jašterka", 50),
  gallery("Sála na oslavy", "/images/restaurant/celebration-room.jpg", GalleryCategory.CELEBRATION, "Priestor na oslavy a posedenia", 60),
];

function item(
  categorySlug: string,
  name: string,
  description: string,
  weight: string,
  price: string,
  allergens: string[],
  station: KitchenStation,
  isFeatured = false,
  isPopular = false,
) {
  return {
    categorySlug,
    name,
    description,
    weight,
    price,
    allergens,
    station,
    imageUrl: station === KitchenStation.PIZZA ? "/images/pizza/pizza-jasterka.jpg" : "/images/menu/food-speciality.jpg",
    isFeatured,
    isPopular,
  };
}

function option(name: string, price: string, type: MenuItemOptionType = MenuItemOptionType.EXTRA) {
  return { name, price, type };
}

function gallery(title: string, imageUrl: string, category: GalleryCategory, alt: string, sortOrder: number) {
  return { title, imageUrl, category, alt, sortOrder };
}

function slugify(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function upsertUser(name: string, email: string, password: string, role: UserRole) {
  const passwordHash = await bcrypt.hash(password, 12);

  await prisma.user.upsert({
    where: { email },
    update: { name, passwordHash, role, isActive: true },
    create: { name, email, passwordHash, role, isActive: true },
  });
}

async function seedMenuItems() {
  const categoryRows = await prisma.category.findMany();
  const categoryBySlug = new Map(categoryRows.map((category) => [category.slug, category]));

  for (const menuItemSeed of menuItems) {
    const category = categoryBySlug.get(menuItemSeed.categorySlug);
    if (!category) throw new Error(`Kategória pre položku "${menuItemSeed.name}" neexistuje.`);

    const menuItem = await prisma.menuItem.upsert({
      where: { slug: slugify(menuItemSeed.name) },
      update: {
        categoryId: category.id,
        name: menuItemSeed.name,
        description: menuItemSeed.description,
        weight: menuItemSeed.weight,
        price: menuItemSeed.price,
        allergens: menuItemSeed.allergens,
        station: menuItemSeed.station,
        imageUrl: menuItemSeed.imageUrl,
        isAvailable: true,
        isFeatured: menuItemSeed.isFeatured,
        isPopular: menuItemSeed.isPopular,
      },
      create: {
        categoryId: category.id,
        name: menuItemSeed.name,
        slug: slugify(menuItemSeed.name),
        description: menuItemSeed.description,
        weight: menuItemSeed.weight,
        price: menuItemSeed.price,
        allergens: menuItemSeed.allergens,
        station: menuItemSeed.station,
        imageUrl: menuItemSeed.imageUrl,
        isAvailable: true,
        isFeatured: menuItemSeed.isFeatured,
        isPopular: menuItemSeed.isPopular,
      },
    });

    if (menuItemSeed.station === KitchenStation.PIZZA) {
      await prisma.menuItemOption.deleteMany({ where: { menuItemId: menuItem.id } });
      await prisma.menuItemOption.createMany({
        data: pizzaOptions.map((pizzaOption, index) => ({
          menuItemId: menuItem.id,
          name: pizzaOption.name,
          price: pizzaOption.price,
          type: pizzaOption.type,
          isAvailable: true,
          sortOrder: index + 1,
        })),
      });
    }
  }
}

async function main() {
  await upsertUser("Admin Jašterka", "admin@jasterka.local", "Admin12345!", UserRole.ADMIN);
  await upsertUser("Kuchyňa Jašterka", "kuchyna@jasterka.local", "Kuchyna12345!", UserRole.KITCHEN);
  await upsertUser("Rozvoz Jašterka", "rozvoz@jasterka.local", "Rozvoz12345!", UserRole.DELIVERY);

  for (const category of categories) {
    await prisma.category.upsert({
      where: { slug: category.slug },
      update: { name: category.name, sortOrder: category.sortOrder, isActive: true },
      create: { ...category, isActive: true },
    });
  }

  await seedMenuItems();

  for (const zone of deliveryZones) {
    await prisma.deliveryZone.upsert({
      where: { slug: zone.slug },
      update: {
        name: zone.name,
        deliveryFee: zone.deliveryFee,
        minimumOrderAmount: zone.minimumOrderAmount,
        estimatedMinutes: zone.estimatedMinutes,
        isActive: true,
        note: "Orientačné hodnoty podľa aktuálneho webu, pred produkciou overiť.",
      },
      create: {
        ...zone,
        isActive: true,
        note: "Orientačné hodnoty podľa aktuálneho webu, pred produkciou overiť.",
      },
    });
  }

  for (let dayOfWeek = 1; dayOfWeek <= 7; dayOfWeek += 1) {
    const existing = await prisma.openingHour.findFirst({ where: { dayOfWeek } });
    const data = { dayOfWeek, openTime: "10:00", closeTime: "22:00", isClosed: false };

    if (existing) await prisma.openingHour.update({ where: { id: existing.id }, data });
    else await prisma.openingHour.create({ data });
  }

  for (const [key, value] of settings) {
    await prisma.restaurantSetting.upsert({
      where: { key },
      update: { value },
      create: { key, value },
    });
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  await prisma.dailyMenu.upsert({
    where: { date: today },
    update: {
      soupName: "Hráškový krém s krutónmi",
      soupDescription: "Ukážkové denné menu, upraviteľné v administrácii.",
      soupAllergens: ["1", "7"],
      menu1Name: "Černohorský kurací rezeň",
      menu1Description: "Zemiakové cestíčko, príloha podľa výberu.",
      menu1Price: "9.50",
      menu1Allergens: ["1", "3"],
      menu2Name: "Rezeň JAŠTERKA XXL",
      menu2Description: "Výber rezňa podľa ponuky.",
      menu2Price: "10.50",
      menu2Allergens: ["1", "3"],
      menu3Name: "Šalát Jašterka",
      menu3Description: "Šalát s kuracími nugetkami v cornflakesoch.",
      menu3Price: "8.50",
      menu3Allergens: ["1", "3"],
      isPublished: true,
    },
    create: {
      date: today,
      soupName: "Hráškový krém s krutónmi",
      soupDescription: "Ukážkové denné menu, upraviteľné v administrácii.",
      soupAllergens: ["1", "7"],
      menu1Name: "Černohorský kurací rezeň",
      menu1Description: "Zemiakové cestíčko, príloha podľa výberu.",
      menu1Price: "9.50",
      menu1Allergens: ["1", "3"],
      menu2Name: "Rezeň JAŠTERKA XXL",
      menu2Description: "Výber rezňa podľa ponuky.",
      menu2Price: "10.50",
      menu2Allergens: ["1", "3"],
      menu3Name: "Šalát Jašterka",
      menu3Description: "Šalát s kuracími nugetkami v cornflakesoch.",
      menu3Price: "8.50",
      menu3Allergens: ["1", "3"],
      isPublished: true,
    },
  });

  await prisma.galleryImage.deleteMany({
    where: { imageUrl: { in: galleryImages.map((image) => image.imageUrl) } },
  });
  await prisma.galleryImage.createMany({ data: galleryImages });

  console.log("Seed dáta Jašterka boli úspešne pripravené.");
}

main()
  .catch((error) => {
    console.error("Seed zlyhal:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
