import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-gradient-to-r from-rose-500 to-amber-400 text-white px-10 py-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Logo & About */}
        <div>
          <h1 className="text-3xl font-bold mb-4 drop-shadow-lg">Foodies</h1>
          <p className="text-white/80">
            Bringing delicious meals to your doorstep. Quality ingredients,
            crafted with love.
          </p>
        </div>

        {/* Navigation Links */}
        <div>
          <h2 className="text-xl font-semibold mb-4 drop-shadow-md">Quick Links</h2>
          <ul className="space-y-2">
            <li className="hover:text-white/90 cursor-pointer transition duration-300">Home</li>
            <li className="hover:text-white/90 cursor-pointer transition duration-300">About</li>
            <li className="hover:text-white/90 cursor-pointer transition duration-300">Menu</li>
            <li className="hover:text-white/90 cursor-pointer transition duration-300">Contact</li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h2 className="text-xl font-semibold mb-4 drop-shadow-md">Follow Us</h2>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white/90 transition duration-300">
              <FaFacebookF size={20} />
            </a>
            <a href="#" className="hover:text-white/90 transition duration-300">
              <FaTwitter size={20} />
            </a>
            <a href="#" className="hover:text-white/90 transition duration-300">
              <FaInstagram size={20} />
            </a>
            <a href="#" className="hover:text-white/90 transition duration-300">
              <FaLinkedinIn size={20} />
            </a>
          </div>
        </div>
      </div>

      <div className="mt-10 border-t border-white/30 pt-6 text-center text-white/80">
        &copy; {new Date().getFullYear()} Foodies. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
