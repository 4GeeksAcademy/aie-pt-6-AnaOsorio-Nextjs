type EmptyStateProps = {
  title?: string;
  actionLabel?: string;
  onAction?: () => void;
};

export const EmptyState = ({ title = "No se encontraron alojamientos", actionLabel, onAction }: EmptyStateProps) => {
  return (
    <div className="rounded-lg border border-zinc-200 bg-white px-6 py-12 text-center">
      <p className="font-semibold text-zinc-900">{title}</p>
      {actionLabel && onAction && (
        <button type="button" onClick={onAction} className="mt-4 min-h-11 rounded-md bg-zinc-900 px-4 text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2">
          {actionLabel}
        </button>
      )}
    </div>
  );
};
