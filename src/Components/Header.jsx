import React from "react";
import { Link } from "react-router-dom";
import { FaSearch } from "react-icons/fa";

function Header() {
  return (
    <header className="bg-gradient-to-r from-rose-500 to-amber-400 shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 flex items-center justify-center bg-white rounded-lg shadow">
            <span className="text-rose-500 font-bold text-lg">🍴</span>
          </div>
          <h1 className="text-xl font-bold text-white">Maad Recipe</h1>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-6 text-white font-medium">
          <Link to="/" className="hover:text-slate-200 transition-colors">
            Home
          </Link>
          <Link to="/category" className="hover:text-slate-200 transition-colors">
            Category
          </Link>
          <Link to="/about" className="hover:text-slate-200 transition-colors">
            About
          </Link>
          <Link to="/contact" className="hover:text-slate-200 transition-colors">
            Contact
          </Link>
        </nav>

        {/* Search Input */}
        <div className="relative hidden sm:block">
          <input
            type="text"
            placeholder="Search recipes..."
            className="pl-10 pr-4 py-2 w-48 md:w-64 rounded-lg shadow bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-rose-300 placeholder-slate-400"
          />
          <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400">
            <FaSearch />
          </span>
        </div>
      </div>
    </header>
  );
}

export default Header;















{/* <div>
          <button className="px-4 py-2 bg-white text-rose-600 font-medium rounded-lg shadow hover:bg-slate-100 transition">
            Search
          </button>
        </div> */}