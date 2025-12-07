"use client";

import { useState } from "react";
import axios from "axios";
import Image from "next/image";
import Footer from "./components/Footer";

export default function Home() {
  const [quote, setQuote] = useState("");
  const [author, setAuthor] = useState("");

  const getQuote = async () => {
    try {
      const res = await axios.get("/api/quote");
      const data = res.data[0];
      setQuote(data.q);
      setAuthor(data.a);
    } catch (err) {
      setQuote("Could not load quote.");
    }
  };

  return (
    <main className="bg-[#FDF7F9] min-h-screen flex flex-col items-center p-6 space-y-16">
      
      {/* Hero Section */}
      <section className="relative w-full h-dvh rounded-2xl overflow-hidden shadow-lg">
        <Image
          src="/family.jpg"
          alt="Cancer Awareness"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-b from-[#A83279]/70 to-[#FDF7F9]/80 flex flex-col justify-center items-center text-center p-6">
          <h1 className="text-5xl font-serif font-bold text-white drop-shadow-md">
            Cancer Awareness & Support
          </h1>
          <p className="text-lg text-white mt-4 max-w-2xl drop-shadow-sm">
            Together we build a community of hope, love, and strength for everyone affected by cancer.
          </p>
          <button className="mt-6 px-8 py-3 bg-[#F06292] text-white font-semibold rounded-xl shadow-lg hover:bg-[#E91E63] transition">
            Get Support
          </button>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="w-full max-w-6xl grid md:grid-cols-3 gap-8 text-center">
        <div className="bg-[#F4D7DD] p-6 rounded-2xl shadow-lg hover:shadow-xl transition">
          <h3 className="text-2xl font-semibold text-[#A83279] mb-2">Awareness</h3>
          <p className="text-[#444]">Learn about different cancers and how to prevent them early.</p>
        </div>
        <div className="bg-[#F4D7DD] p-6 rounded-2xl shadow-lg hover:shadow-xl transition">
          <h3 className="text-2xl font-semibold text-[#A83279] mb-2">Support</h3>
          <p className="text-[#444]">Join a community that supports patients, families, and caregivers.</p>
        </div>
        <div className="bg-[#F4D7DD] p-6 rounded-2xl shadow-lg hover:shadow-xl transition">
          <h3 className="text-2xl font-semibold text-[#A83279] mb-2">Prevention</h3>
          <p className="text-[#444]">Adopt healthy habits and stay informed to reduce risk.</p>
        </div>
      </section>

      {/* Quote Section */}
      <section className="w-full max-w-3xl text-center">
        <h2 className="text-3xl font-semibold text-[#A83279] mb-4">Daily Inspiration</h2>
        <button
          onClick={getQuote}
          className="bg-[#F06292] text-white px-6 py-2 rounded-xl shadow-lg hover:bg-[#E91E63] transition"
        >
          Load Quote
        </button>
        {quote && (
          <div className="mt-6 bg-white p-6 rounded-2xl shadow-md border border-[#F4D7DD] animate-fadeIn">
            <p className="text-lg italic text-[#444]">"{quote}"</p>
            <p className="text-sm text-[#A83279] mt-2">— {author}</p>
          </div>
        )}
      </section>

      {/* Contact Form */}
      <section className="w-full max-w-4xl bg-white p-8 rounded-2xl shadow-lg border border-[#F4D7DD]">
        <h2 className="text-3xl font-semibold mb-6 text-center text-[#A83279]">
          Contact Us
        </h2>
        <form className="grid md:grid-cols-2 gap-6">
          <input
            type="text"
            placeholder="Your Name"
            className="border p-4 rounded-xl bg-[#FDF7F9] focus:outline-none focus:ring-2 focus:ring-[#F06292]"
          />
          <input
            type="email"
            placeholder="Email Address"
            className="border p-4 rounded-xl bg-[#FDF7F9] focus:outline-none focus:ring-2 focus:ring-[#F06292]"
          />
          <textarea
            placeholder="Your Message"
            className="border p-4 rounded-xl bg-[#FDF7F9] h-32 resize-none focus:outline-none focus:ring-2 focus:ring-[#F06292] md:col-span-2"
          ></textarea>
          <button
            type="button"
            className="md:col-span-2 bg-[#F06292] text-white py-4 rounded-xl hover:bg-[#E91E63] transition"
          >
            Send Message
          </button>
        </form>
      </section>

      {/* Footer */}
      <Footer />
    </main>
  );
}
