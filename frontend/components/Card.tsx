
interface CardProps {
  title: string;
  description: string;
}

export default function Card({ title, description }: CardProps) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-md">

      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-gray-100">
        <span className="text-xl font-bold text-gray-700">₹</span>
      </div>

      <h3 className="mb-3 text-xl font-bold text-gray-900">
        {title}
      </h3>

      <p className="text-sm leading-relaxed text-gray-600">
        {description}
      </p>

    </div>
  );
}
