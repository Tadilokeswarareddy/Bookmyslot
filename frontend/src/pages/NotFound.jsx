import React from 'react'
import { Link } from "react-router-dom";
import Logo from "../components/Logo"

const NotFound = () => {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="bg-brand-800 px-6 py-4">
        <Logo />
      </header>
      <main className="flex flex-1 items-center justify-center px-4">
        <div className="w-full max-w-md rounded-xl border border-line bg-white p-8 text-center shadow-sm">
          <span className="rounded-full bg-warning-bg px-3 py-1 text-xs font-semibold text-warning">
            Page not found
          </span>
          <p className="mt-4 text-7xl font-bold text-brand-800">404</p>
          <h1 className="mt-2 text-xl font-bold">This slot isn't on the calendar</h1>
          <p className="mt-2 text-sm text-muted">The page you're looking for doesn't exist or has moved.</p>
          <Link to="/" className="mt-6 inline-block rounded-lg bg-brand-800 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-700">
            Back to home
          </Link>
        </div>
      </main>
    </div>
    
  )
}

export default NotFound