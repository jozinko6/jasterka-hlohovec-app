import { updateReservationStatusAction } from "@/app/actions/admin";
import { AdminTable } from "@/components/admin/AdminTable";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/formatters";
import { getReservations } from "@/lib/services/reservation-service";

export default async function AdminReservationsPage() {
  const reservations = await getReservations();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-olive-950">Rezervácie</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Prehľad rezervácií s jednoduchým potvrdením alebo odmietnutím.
        </p>
      </div>
      <AdminTable
        columns={["Meno", "Telefón", "Dátum", "Čas", "Osoby", "Priestor", "Stav", "Akcie"]}
        rows={reservations.map((reservation) => [
          reservation.name,
          reservation.phone,
          formatDate(reservation.date),
          reservation.time,
          reservation.guests,
          reservation.spaceType,
          reservation.status,
          <div key={reservation.id} className="flex flex-wrap gap-2">
            {reservation.status === "NEW" ? (
              <>
                <ReservationStatusForm id={reservation.id} status="CONFIRMED" label="Potvrdiť" />
                <ReservationStatusForm id={reservation.id} status="REJECTED" label="Odmietnuť" variant="outline" />
              </>
            ) : null}
          </div>,
        ])}
      />
    </div>
  );
}

function ReservationStatusForm({
  id,
  status,
  label,
  variant,
}: {
  id: string;
  status: string;
  label: string;
  variant?: "outline";
}) {
  return (
    <form action={updateReservationStatusAction}>
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="status" value={status} />
      <Button size="sm" type="submit" variant={variant}>
        {label}
      </Button>
    </form>
  );
}
