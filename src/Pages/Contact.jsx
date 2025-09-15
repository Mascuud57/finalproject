import React from "react";

function Contact() {
  return (
    <div className="px-10 py-20 bg-gray-50">
      {/* Header */}
      <h1 className="text-center font-bold text-5xl text-gray-800 mb-10">
        Contact Us
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-20">
        {/* Contact Info */}
        <div className="space-y-6">
          <h2 className="text-3xl font-semibold text-gray-800 mb-5">Get in Touch</h2>
          <p className="text-gray-600 leading-relaxed">
            We'd love to hear from you! Reach out to us via the contact form or
            through our social media channels.
          </p>

          {/* Info Cards */}
          <div className="space-y-4">
            <div className="bg-white p-5 rounded-2xl shadow-lg transform transition duration-300 hover:scale-105 hover:shadow-2xl flex items-center gap-4">
              <span className="text-2xl">📞</span>
              <p className="text-gray-700 font-semibold">+123 456 7890</p>
            </div>
            <div className="bg-white p-5 rounded-2xl shadow-lg transform transition duration-300 hover:scale-105 hover:shadow-2xl flex items-center gap-4">
              <span className="text-2xl">✉️</span>
              <p className="text-gray-700 font-semibold">info@yourdomain.com</p>
            </div>
            <div className="bg-white p-5 rounded-2xl shadow-lg transform transition duration-300 hover:scale-105 hover:shadow-2xl flex items-center gap-4">
              <span className="text-2xl">📍</span>
              <p className="text-gray-700 font-semibold">123 Main Street, City, Country</p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-white p-10 rounded-2xl shadow-lg">
          <form className="space-y-6">
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Name</label>
              <input
                type="text"
                className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400 transition duration-300"
                placeholder="Your Name"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Email</label>
              <input
                type="email"
                className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400 transition duration-300"
                placeholder="Your Email"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Message</label>
              <textarea
                className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400 transition duration-300"
                rows="5"
                placeholder="Your Message"
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-orange-400 text-white font-bold py-3 rounded-xl hover:bg-orange-500 transition duration-300"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>

      {/* Google Map Section */}
      <div className="w-full h-96 rounded-2xl overflow-hidden shadow-lg">
        <iframe
          title="Google Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.086890731086!2d-122.41941508468104!3d37.77492927975939!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80858064b4fa3b49%3A0xabc12345!2sSan%20Francisco%2C%20CA!5e0!3m2!1sen!2sus!4v1694694300000!5m2!1sen!2sus"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </div>
  );
}

export default Contact;
