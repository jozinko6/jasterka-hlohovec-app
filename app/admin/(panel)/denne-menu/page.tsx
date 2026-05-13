import { format } from "date-fns";
import { updateDailyMenuAction } from "@/app/actions/admin";
import { formatDate, formatPrice } from "@/lib/formatters";
import { getTodayDailyMenu } from "@/lib/services/daily-menu-service";

export const dynamic = "force-dynamic";

function allergensToInput(allergens: string[]) {
  return allergens.join(", ");
}

function priceToInput(price: { toString(): string } | null) {
  return price ? price.toString() : "";
}

type MenuFieldsetProps = {
  index: 1 | 2 | 3;
  name?: string | null;
  description?: string | null;
  price?: { toString(): string } | null;
  allergens: string[];
  isSoldOut: boolean;
};

function MenuFieldset({ index, name, description, price, allergens, isSoldOut }: MenuFieldsetProps) {
  return (
    <fieldset className="rounded-2xl border bg-white p-4 shadow-sm">
      <legend className="px-1 text-sm font-semibold text-olive-950">Menu {index}</legend>
      <div className="mt-3 space-y-3">
        <label className="block text-sm font-medium">
          Názov
          <input
            name={`menu${index}Name`}
            defaultValue={name ?? ""}
            className="mt-1 w-full rounded-xl border px-3 py-2"
            placeholder={`Menu ${index}`}
          />
        </label>
        <label className="block text-sm font-medium">
          Popis
          <textarea
            name={`menu${index}Description`}
            defaultValue={description ?? ""}
            className="mt-1 min-h-20 w-full rounded-xl border px-3 py-2"
            placeholder="Krátky popis jedla"
          />
        </label>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block text-sm font-medium">
            Cena
            <input
              name={`menu${index}Price`}
              defaultValue={priceToInput(price ?? null)}
              className="mt-1 w-full rounded-xl border px-3 py-2"
              inputMode="decimal"
              placeholder="6.90"
            />
          </label>
          <label className="block text-sm font-medium">
            Alergény
            <input
              name={`menu${index}Allergens`}
              defaultValue={allergensToInput(allergens)}
              className="mt-1 w-full rounded-xl border px-3 py-2"
              placeholder="1, 3, 7"
            />
          </label>
        </div>
        <label className="flex items-center gap-2 text-sm font-medium">
          <input name={`menu${index}IsSoldOut`} type="checkbox" defaultChecked={isSoldOut} />
          Vypredané
        </label>
      </div>
    </fieldset>
  );
}

export default async function AdminDailyMenuPage() {
  const menu = await getTodayDailyMenu();
  const dateValue = menu ? format(menu.date, "yyyy-MM-dd") : format(new Date(), "yyyy-MM-dd");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-olive-950">Denné menu</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Upravte dnešnú polievku a tri denné menu položky. Zmeny sa zobrazia na verejnej stránke denného menu.
        </p>
      </div>

      <div className="rounded-2xl border bg-cream-50 p-5">
        <p className="text-sm font-medium text-olive-950">
          Aktuálny deň: {menu ? formatDate(menu.date) : "Denné menu zatiaľ nie je vytvorené"}
        </p>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {[1, 2, 3].map((index) => {
            const name = index === 1 ? menu?.menu1Name : index === 2 ? menu?.menu2Name : menu?.menu3Name;
            const price = index === 1 ? menu?.menu1Price : index === 2 ? menu?.menu2Price : menu?.menu3Price;
            const soldOut =
              index === 1 ? menu?.menu1IsSoldOut : index === 2 ? menu?.menu2IsSoldOut : menu?.menu3IsSoldOut;

            return (
              <div key={index} className="rounded-xl border bg-white p-4">
                <p className="text-sm text-muted-foreground">Menu {index}</p>
                <p className="mt-2 font-medium">{name ?? "Nie je vyplnené"}</p>
                <p className="mt-2 text-sm">
                  {price ? formatPrice(price) : "-"} · {soldOut ? "Vypredané" : "Dostupné"}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <form action={updateDailyMenuAction} className="space-y-5">
        <div className="rounded-2xl border bg-white p-4 shadow-sm">
          <div className="grid gap-4 md:grid-cols-[220px_1fr]">
            <label className="block text-sm font-medium">
              Dátum
              <input name="date" type="date" defaultValue={dateValue} className="mt-1 w-full rounded-xl border px-3 py-2" />
            </label>
            <label className="flex items-end gap-2 text-sm font-medium">
              <input name="isPublished" type="checkbox" defaultChecked={menu?.isPublished ?? true} className="mb-3" />
              <span className="mb-2">Publikovať denné menu</span>
            </label>
          </div>
        </div>

        <fieldset className="rounded-2xl border bg-white p-4 shadow-sm">
          <legend className="px-1 text-sm font-semibold text-olive-950">Polievka</legend>
          <div className="mt-3 grid gap-3 md:grid-cols-2">
            <label className="block text-sm font-medium">
              Názov
              <input
                name="soupName"
                defaultValue={menu?.soupName ?? ""}
                className="mt-1 w-full rounded-xl border px-3 py-2"
                placeholder="Polievka dňa"
              />
            </label>
            <label className="block text-sm font-medium">
              Alergény
              <input
                name="soupAllergens"
                defaultValue={allergensToInput(menu?.soupAllergens ?? [])}
                className="mt-1 w-full rounded-xl border px-3 py-2"
                placeholder="1, 7"
              />
            </label>
          </div>
          <label className="mt-3 block text-sm font-medium">
            Popis
            <textarea
              name="soupDescription"
              defaultValue={menu?.soupDescription ?? ""}
              className="mt-1 min-h-20 w-full rounded-xl border px-3 py-2"
              placeholder="Krátky popis polievky"
            />
          </label>
        </fieldset>

        <div className="grid gap-4 lg:grid-cols-3">
          <MenuFieldset
            index={1}
            name={menu?.menu1Name}
            description={menu?.menu1Description}
            price={menu?.menu1Price}
            allergens={menu?.menu1Allergens ?? []}
            isSoldOut={menu?.menu1IsSoldOut ?? false}
          />
          <MenuFieldset
            index={2}
            name={menu?.menu2Name}
            description={menu?.menu2Description}
            price={menu?.menu2Price}
            allergens={menu?.menu2Allergens ?? []}
            isSoldOut={menu?.menu2IsSoldOut ?? false}
          />
          <MenuFieldset
            index={3}
            name={menu?.menu3Name}
            description={menu?.menu3Description}
            price={menu?.menu3Price}
            allergens={menu?.menu3Allergens ?? []}
            isSoldOut={menu?.menu3IsSoldOut ?? false}
          />
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="rounded-full bg-orange-700 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-orange-800"
          >
            Uložiť denné menu
          </button>
        </div>
      </form>
    </div>
  );
}
