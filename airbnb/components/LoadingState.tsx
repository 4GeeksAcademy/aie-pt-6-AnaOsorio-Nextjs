export const LoadingState = () => {
  return (
    <div className="flex min-h-48 items-center justify-center" role="status" aria-live="polite">
      <span className="rounded-md border border-zinc-200 bg-white px-4 py-2 text-sm text-zinc-600">
        Cargando alojamientos...
      </span>
    </div>
  );
};
