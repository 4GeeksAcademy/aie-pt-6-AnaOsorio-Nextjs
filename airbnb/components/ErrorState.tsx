type ErrorStateProps = {
  title?: string;
};

export const ErrorState = ({ title = "No se pudo cargar la información" }: ErrorStateProps) => {
  return (
    <div className="rounded-lg border border-red-200 bg-red-50 px-6 py-10 text-center" role="alert">
      <p className="font-semibold text-red-900">{title}</p>
    </div>
  );
};
