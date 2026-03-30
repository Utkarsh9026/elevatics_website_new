import Link from "next/link";

export default function TopOemWhyElevatics() {
  return (
    <section className="w-full bg-white px-6 sm:px-10 md:px-16 lg:px-24 py-8 sm:py-10">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center pt-6 border-t border-gray-200">
          <Link
            href="/categories"
            className="text-sm text-gray-500 hover:text-gray-800 transition-colors flex items-center gap-2"
          >
            <span>←</span>
            <span>Previous</span>
          </Link>
          <Link
            href="/categories"
            className="text-sm text-gray-500 hover:text-gray-800 transition-colors flex items-center gap-2"
          >
            <span>Next</span>
            <span>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
