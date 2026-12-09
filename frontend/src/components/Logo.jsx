export default function Logo({ className = "text-white" }) {
  return (
    <div className={`flex items-center gap-2 font-bold tracking-wide ${className}`}>
      <span className="text-3xl leading-none">B</span>
      <span className="text-sm">BOOKLUMO</span>
    </div>
  );
}
