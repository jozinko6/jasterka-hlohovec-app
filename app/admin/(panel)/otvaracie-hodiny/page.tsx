import { OpeningHours } from "@/components/layout/OpeningHours";

export default function AdminOpeningHoursPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Otváracie hodiny</h1>
        <p className="text-muted-foreground">Model OpeningHour je pripravený na úpravu hodín a sviatkov z administrácie.</p>
      </div>
      <OpeningHours />
    </div>
  );
}
