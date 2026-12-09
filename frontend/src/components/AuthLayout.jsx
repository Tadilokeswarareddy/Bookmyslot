import Logo from "./Logo";

export default function AuthLayout({ title, subtitle, children }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-[2fr_3fr]">
      <aside className="hidden flex-col justify-between bg-brand-800 p-10 text-white lg:flex">
        <Logo />
        <div>
          <h2 className="text-3xl font-bold leading-tight">Run your bookings from one place.</h2>
          <p className="mt-3 max-w-sm text-brand-100/80">
            Appointments, customers, staff and revenue, all on a single dashboard.
          </p>
        </div>
        <p className="text-xs text-brand-100/60">© {new Date().getFullYear()} Booklumo</p>
      </aside>

      <main className="flex flex-col items-center justify-center px-4 py-10">
        <Logo className="mb-8 text-brand-800 lg:hidden" />
        <div className="w-full max-w-md rounded-xl border border-line bg-white p-6 shadow-sm sm:p-8">
          <h1 className="text-2xl font-bold">{title}</h1>
          <p className="mt-1 mb-6 text-sm text-muted">{subtitle}</p>
          {children}
        </div>
      </main>
    </div>
  );
}
