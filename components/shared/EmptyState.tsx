type EmptyStateProps = {
  title?: string;
  description?: string;
};

export function EmptyState({
  title = "Žiadne dáta",
  description = "Zatiaľ tu nie sú žiadne záznamy.",
}: EmptyStateProps) {
  return (
    <div className="rounded-2xl border border-dashed bg-white/70 p-8 text-center">
      <h2 className="font-semibold text-olive-900">{title}</h2>
      <p className="mt-2 text-sm text-muted-foreground">{description}</p>
    </div>
  );
}
