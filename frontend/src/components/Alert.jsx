const styles = {
  error: "bg-danger-bg text-danger",
  success: "bg-success-bg text-success",
};

export default function Alert({ type = "error", children }) {
  if (!children) return null;
  return (
    <div role="alert" className={`rounded-lg px-3 py-2 text-sm ${styles[type]}`}>
      {children}
    </div>
  );
}
