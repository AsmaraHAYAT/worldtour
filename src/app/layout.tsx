import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "TravelEase - Explore the World with Ease",
  description: "Discover travel destinations and plan your perfect trip with TravelEase.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-800">
        {/* Navbar */}
        <header className="flex justify-between items-center p-4 shadow-md bg-blue-50">
          <h1 className="text-2xl font-bold text-blue-600">TravelEase</h1>
          <nav className="space-x-4">
            <Link href="/" className="hover:text-blue-600">Home</Link>
            <Link href="/about" className="hover:text-blue-500">About</Link>
            <Link href="/contact" className="hover:text-blue-600">Contact</Link>
          </nav>
        </header>

        {/* Main Content */}
        <main className="p-6">{children}</main>

        {/* Footer */}
        <footer className="text-center py-4 bg-blue-50 mt-10 text-sm text-gray-600">
          © 2025 TravelEase. Explore the World with Ease.
        </footer>
      </body>
    </html>
  );
}
