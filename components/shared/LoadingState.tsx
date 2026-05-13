export function LoadingState({ label = "Načítavam..." }) {
  return <div className="rounded-lg border p-6 text-sm text-muted-foreground">{label}</div>;
}
