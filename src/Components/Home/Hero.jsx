import React from "react";

function Hero() {
  return (
    <section className="relative bg-gradient-to-r from-rose-500 to-amber-400 text-white">
      <div className="max-w-7xl mx-auto px-6 py-20 lg:py-32 flex flex-col lg:flex-row items-center gap-10">
        
        {/* Left Content */}
        <div className="flex-1 text-center lg:text-left">
          <h1 className="text-4xl lg:text-6xl font-extrabold leading-tight mb-6 drop-shadow">
            Find & Prepare <br /> The Best Dishes
          </h1>
          <p className="text-lg lg:text-xl mb-8 max-w-xl mx-auto lg:mx-0">
            Discover thousands of easy, healthy recipes perfect for your family. 
            Start searching right here.
          </p>

          {/* Call to Action */}
          <div className="flex justify-center lg:justify-start gap-4">
            <button className="px-6 py-3 bg-white text-rose-600 font-semibold rounded-xl shadow hover:bg-slate-100 transition">
              Explore Recipes
            </button>
            <button className="px-6 py-3 bg-rose-700 text-white font-semibold rounded-xl shadow hover:bg-rose-800 transition">
              Get Started
            </button>
          </div>
        </div>

        {/* Right Image / Illustration */}
        <div className="flex-1 flex justify-center">
          <img
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80"
            alt="Delicious food"
            className="rounded-2xl shadow-2xl w-full max-w-md object-cover"
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;
