import React from "react";

function About() {
  return (
    <div className="px-10 py-20 bg-gray-50">
      {/* Header */}
      <h1 className="text-center font-bold text-5xl text-gray-800 mb-10">
        About Us
      </h1>

      {/* About Section */}
      <div className="flex flex-col md:flex-row items-center gap-10 mb-20">
        <img
          className="w-full md:w-1/2 rounded-2xl shadow-lg transform transition duration-300 hover:scale-105"
          src="https://i.pinimg.com/736x/67/54/2d/67542d5f476d6504046007f1d5637b74.jpg"
          alt="About Us"
        />
        <div className="md:w-1/2">
          <h2 className="text-3xl font-semibold mb-5 text-gray-800">Our Story</h2>
          <p className="text-gray-600 mb-5 leading-relaxed">
            We are passionate about delivering the best food experience.
            Our mission is to provide delicious meals with fresh ingredients
            and top-notch service.
          </p>
          <p className="text-gray-600 leading-relaxed">
            From humble beginnings, we have grown into a community-loved
            brand that values quality, creativity, and customer satisfaction.
          </p>
        </div>
      </div>

      {/* Features / Team Section */}
      <h2 className="text-4xl font-bold text-center text-gray-800 mb-10">
        Meet Our Team
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
        {/* Team Member 1 */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-2xl text-center p-5">
          <img
            className="w-32 h-32 mx-auto rounded-full object-cover mb-5"
            src="https://i.pinimg.com/736x/bf/d5/9a/bfd59a710cd31899a8553e9b38d536e2.jpg"
            alt="Team Member"
          />
          <h3 className="text-xl font-semibold mb-2 text-gray-800">John Doe</h3>
          <p className="text-gray-600">Founder & Chef</p>
        </div>

        {/* Team Member 2 */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-2xl text-center p-5">
          <img
            className="w-32 h-32 mx-auto rounded-full object-cover mb-5"
            src="https://i.pinimg.com/736x/da/13/0e/da130e9a7c2ee99d417c746ecf2f17e3.jpg"
            alt="Team Member"
          />
          <h3 className="text-xl font-semibold mb-2 text-gray-800">Jane Smith</h3>
          <p className="text-gray-600">Head of Operations</p>
        </div>
       

        {/* Team Member 3 */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-2xl text-center p-5">
          <img
            className="w-32 h-32 mx-auto rounded-full object-cover mb-5"
            src="https://i.pinimg.com/1200x/9b/4d/f5/9b4df53f935b1fea8fe0115461cb37c9.jpg"
            alt="Team Member"
          />
          <h3 className="text-xl font-semibold mb-2 text-gray-800">Mike Johnson</h3>
          <p className="text-gray-600">Marketing Lead</p>
        </div>
      </div>
    </div>
  );
}

export default About;
