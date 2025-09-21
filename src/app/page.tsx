'use client';
import React from 'react';

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gray-50 text-center py-10">
      <img
        src="/mobile-banner.jpg"
        alt="Mobile Market Banner"
        className="w-middle h-100 object-cover mb-6"
      />
      <h1 className="text-4xl font-bold text-gray-800">Welcome to Online Mobile Market</h1>
      <p className="text-gray-600 mt-4 max-w-2xl mx-auto px-4">
        Online Mobile Market is your one-stop destination to buy the latest smartphones at the best prices.
        From budget phones to flagship devices, we bring you a wide variety of mobile phones from top brands.
        Browse, compare, and order — all from the comfort of your home.
      </p>
    </div>
  );
};

export default HomePage;
