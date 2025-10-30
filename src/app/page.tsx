"use client";

export default function HomePage() {
  return (
    <div className="text-center">
      <h2 className="text-4xl font-bold text-blue-600 mb-4">
        Welcome to TravelEase
      </h2>
      <p className="text-lg mb-6">
        Discover breathtaking destinations and make your travel dreams come true.
      </p>
      <img
        src="beach.jpg"
        alt="Beach vacation"
        className="rounded-2xl shadow-md mx-auto max-w-lg"
      />
      <p className="mt-6 text-gray-600">
        Book your next adventure with ease and comfort.
      </p>
    </div>
  );
}
