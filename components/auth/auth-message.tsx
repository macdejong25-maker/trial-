type AuthMessageProps = {
  error?: string;
  success?: string;
};

export function AuthMessage({ error, success }: AuthMessageProps) {
  if (!error && !success) {
    return null;
  }

  return (
    <div
      className={
        error
          ? "rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
          : "rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-700"
      }
    >
      {error ?? success}
    </div>
  );
}
