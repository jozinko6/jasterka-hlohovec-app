const hours = [
  ["Pondelok", "10:00 - 22:00"],
  ["Utorok", "10:00 - 22:00"],
  ["Streda", "10:00 - 22:00"],
  ["Štvrtok", "10:00 - 22:00"],
  ["Piatok", "10:00 - 23:00"],
  ["Sobota", "10:00 - 23:00"],
  ["Nedeľa", "10:00 - 22:00"],
];

export function OpeningHours() {
  return (
    <div className="rounded-lg border bg-card p-5">
      <h3 className="font-semibold">Otváracie hodiny</h3>
      <div className="mt-4 space-y-2 text-sm">
        {hours.map(([day, time]) => (
          <div key={day} className="flex items-center justify-between gap-4">
            <span className="text-muted-foreground">{day}</span>
            <span className="font-medium">{time}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function isRestaurantOpen(date = new Date()) {
  const day = date.getDay();
  const hour = date.getHours();
  const close = day === 5 || day === 6 ? 23 : 22;
  return hour >= 10 && hour < close;
}
