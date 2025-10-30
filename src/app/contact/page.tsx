"use client";

export default function ContactPage() {
  return (
    <div className="max-w-xl mx-auto text-center">
      <h2 className="text-3xl font-bold text-blue-600 mb-4">Get in Touch</h2>
      <p className="text-lg mb-6">
        Have questions or want to plan your next trip? Reach out to us below!
      </p>
      <form className="flex flex-col space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="border p-2 rounded-md"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="border p-2 rounded-md"
        />
        <textarea
          placeholder="Your Message"
          className="border p-2 rounded-md"
          rows={4}
        />
        <button
          type="submit"
          className="bg-blue-600 text-white p-2 rounded-md hover:bg-blue-700 transition"
        >
          Send Message
        </button>
      </form>
    </div>
  );
}
