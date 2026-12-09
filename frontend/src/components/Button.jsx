export default function Button({ className = "", loading, children, ...props }) {
  return (
    <button
      disabled={loading}
      className={`rounded-lg bg-brand-800 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
      {...props}
    >
      {loading ? "Please wait…" : children}
    </button>
  );
}
