type CatalogHeaderProps = {
  resultCount: number;
  sortOrder: "asc" | "desc";
  onSortChange: (order: "asc" | "desc") => void;
};

export const CatalogHeader = ({ resultCount, sortOrder, onSortChange }: CatalogHeaderProps) => {
  return (
    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <p className="font-semibold text-zinc-900">{resultCount} resultados</p>
      <label className="flex items-center gap-2 text-sm text-zinc-700">
        Ordenar
        <select
          value={sortOrder}
          onChange={(event) => onSortChange(event.target.value as "asc" | "desc")}
          className="min-h-11 rounded-md border border-zinc-300 bg-white px-3 text-zinc-900"
        >
          <option value="asc">Ascendente por precio</option>
          <option value="desc">Descendente por precio</option>
        </select>
      </label>
    </div>
  );
};
