"use client";

export default function AboutPage() {
  return (
    <div className="max-w-2xl mx-auto text-center">
      <h2 className="text-3xl font-bold text-blue-600 mb-4">About TravelEase</h2>
      <p className="text-lg mb-6">
        TravelEase was founded with the mission to make travel simple, affordable,
        and unforgettable. We help travelers explore the world effortlessly with
        curated packages and travel tips.
      </p>
      <img
        src="travel.jpg"
        alt="Travel team"
        className="rounded-2xl shadow-md mx-auto max-w-lg"
      />
    </div>
  );
}
