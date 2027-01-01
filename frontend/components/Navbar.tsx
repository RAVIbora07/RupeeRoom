
import Link from "next/link";

export default function Navbar() {
  return (
    <header className="w-full border-b border-gray-200 bg-white">
      <nav className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-5">

        {/* Logo */}
        <Link
          href="/"
          className="text-2xl font-bold text-gray-900"
        >
          RupeeRoom<span className="text-green-600">.</span>
        </Link>

        {/* Navigation Links */}
        <div className="flex flex-wrap items-center gap-5 text-sm font-medium text-gray-600">
          <Link href="/" className="transition hover:text-green-600">
            Home
          </Link>

          <Link href="/about" className="transition hover:text-green-600">
            About
          </Link>

          <Link href="/dashboard" className="transition hover:text-green-600">
            Dashboard
          </Link>

          <Link
            href="/login"
            className="rounded-lg bg-green-600 px-5 py-2.5 text-white transition hover:bg-green-700"
          >
            Login
          </Link>
        </div>

      </nav>
    </header>
  );
}
