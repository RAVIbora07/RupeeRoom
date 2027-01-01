import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Dashboard() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />

      <section className="mx-auto max-w-7xl px-6 py-20">
        <h1 className="text-4xl font-bold text-gray-900">
          Your Dashboard
        </h1>

        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-gray-600">
          Welcome to your RupeeRoom dashboard. Here you will be able to
          monitor your monthly allowance, track expenses, view your
          remaining balance, and manage your budget.
        </p>
      </section>

      <Footer />
    </main>
  );
}