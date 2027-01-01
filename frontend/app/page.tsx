import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Card from "@/components/Card";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />

      <Hero />

      <section className="px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold text-gray-900">
              Manage Your Money Better
            </h2>
            <p className="mt-3 text-gray-600">
              Everything you need to stay in control of your finances.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card
              title="Track Expenses"
              description="Keep track of your daily spending and understand where your money goes."
            />

            <Card
              title="Monthly Budget"
              description="Plan your monthly allowance and manage your spending wisely."
            />

            <Card
              title="AI Financial Advice"
              description="Get helpful suggestions to make smarter financial decisions."
            />
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}