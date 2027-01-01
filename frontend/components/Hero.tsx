
import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-white px-6 py-20 md:py-28">
      <div className="mx-auto max-w-7xl">

        <div className="max-w-3xl">

          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-green-600">
            Welcome to RupeeRoom
          </p>

          <h1 className="text-4xl font-bold leading-tight text-gray-900 md:text-6xl">
            Manage Your Money Smarter with RupeeRoom
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-gray-600">
            Track your monthly allowance, manage expenses, and avoid
            running out of money before the month ends. Make smarter
            financial decisions with the help of AI.
          </p>

          <div className="mt-8">
            <Link
              href="/login"
              className="inline-block rounded-lg bg-green-600 px-7 py-3 font-semibold text-white transition hover:bg-green-700"
            >
              Get Started
            </Link>
          </div>

        </div>

      </div>
    </section>
  );
}
