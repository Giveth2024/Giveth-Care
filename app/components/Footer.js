import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full max-w-6xl text-center py-6 text-[#A83279] mx-auto">
      <p>Raising hope, one ribbon at a time.</p>

      <div className="flex justify-center space-x-2 mt-2">
        <span className="w-6 h-2 bg-pink-500 rounded-full"></span>
        <span className="w-6 h-2 bg-orange-500 rounded-full"></span>
        <span className="w-6 h-2 bg-purple-500 rounded-full"></span>
        <span className="w-6 h-2 bg-teal-500 rounded-full"></span>
      </div>

      <p className="mt-2 text-sm text-gray-600">
        <Link
          href="https://www.flaticon.com/free-icons/collaboration"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-pink-500"
        >
          Collaboration icons created by gravisio - Flaticon
        </Link>
      </p>
    </footer>
  );
}
