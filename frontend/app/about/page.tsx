import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function About() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />

      <section className="mx-auto max-w-7xl px-6 py-20">
        <h1 className="text-4xl font-bold text-gray-900">
          About RupeeRoom
        </h1>

        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-gray-600">
          RupeeRoom helps college students manage their monthly allowance,
          track expenses, and make smarter financial decisions. Our goal
          is to help students spend confidently and avoid running out of
          money before the month ends.
        </p>
      </section>

      <Footer />
    </main>
  );
}