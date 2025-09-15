import React from "react";

function Category() {
  return (
    <div className="px-10 py-10">
      <h1 className="text-center font-bold text-5xl mt-10 text-gray-800">
        Explore Categories
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 mt-20">
        {/* Card 1 */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-2xl">
          <img
            className="w-full h-48 object-cover"
            src="https://i.pinimg.com/736x/67/54/2d/67542d5f476d6504046007f1d5637b74.jpg"
            alt="Hamburger"
          />
          <div className="p-5">
            <h2 className="text-xl font-semibold mb-2 text-gray-800">Hamburger</h2>
            <div className="flex justify-between items-center text-gray-600">
              <span className="font-bold text-lg">$20</span>
              <span>⭐⭐⭐⭐⭐</span>
            </div>
          </div>
        </div>

        {/* Waxaad ku dari kartaa cards kale halkan */}
        {/* Card 2 */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-2xl">
          <img
            className="w-full h-48 object-cover "
            src="https://i.pinimg.com/1200x/6c/5c/2c/6c5c2cf3f8b95a77795af88dbfd68b66.jpg"
            alt="Pizza"
          />
          <div className="p-5">
            <h2 className="text-xl font-semibold mb-2 text-gray-800">Chicken Fries</h2>
            <div className="flex justify-between items-center text-gray-600">
              <span className="font-bold text-lg">$80</span>
              <span>⭐⭐⭐⭐</span>
            </div>
          </div>
        </div>


           <div className="bg-white rounded-2xl shadow-lg overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-2xl">
          <img
            className="w-full h-48 object-cover"
            src="https://i.pinimg.com/1200x/3c/a9/9a/3ca99a55d718100b7dc154093d704410.jpg"
            alt="Pizza"
          />
          <div className="p-5">
            <h2 className="text-xl font-semibold mb-2 text-gray-800">Steak Fries</h2>
            <div className="flex justify-between items-center text-gray-600">
              <span className="font-bold text-lg">$50</span>
              <span>⭐⭐⭐⭐</span>
            </div>
          </div>
        </div>




          <div className="bg-white rounded-2xl shadow-lg overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-2xl">
          <img
            className="w-full h-48 object-cover"
            src="https://i.pinimg.com/736x/ae/cd/e0/aecde057e0bae94f881ba4703fa3fe2f.jpg"
            alt="Pizza"
          />
          <div className="p-5">
            <h2 className="text-xl font-semibold mb-2 text-gray-800">Pizza </h2>
            <div className="flex justify-between items-center text-gray-600">
              <span className="font-bold text-lg">$77</span>
              <span>⭐⭐⭐⭐</span>
            </div>
          </div>
        </div>



          <div className="bg-white rounded-2xl shadow-lg overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-2xl">
          <img
            className="w-full h-48 object-cover"
            src="https://i.pinimg.com/736x/ed/a6/f9/eda6f9cf4372ff750e142759c42d150b.jpg"
            alt="Pizza"
          />
          <div className="p-5">
            <h2 className="text-xl font-semibold mb-2 text-gray-800">Beef Burrito</h2>
            <div className="flex justify-between items-center text-gray-600">
              <span className="font-bold text-lg">$23</span>
              <span>⭐⭐⭐⭐</span>
            </div>
          </div>
        </div>



          <div className="bg-white rounded-2xl shadow-lg overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-2xl">
          <img
            className="w-full h-48 object-cover"
            src="https://i.pinimg.com/736x/3b/a8/31/3ba8314c98e5dd20a7a974c4b7601bca.jpg"
            alt="Pizza"
          />
          <div className="p-5">
            <h2 className="text-xl font-semibold mb-2 text-gray-800">Somsa</h2>
            <div className="flex justify-between items-center text-gray-600">
              <span className="font-bold text-lg">$29</span>
              <span>⭐⭐⭐⭐</span>
            </div>
          </div>
        </div>


       





      </div>
    </div>
  );
}

export default Category;







































// const categories = [
//   {
//     name: "Breakfast",
//     image: "https://images.unsplash.com/photo-1506801310323-534be5e7b7b3?auto=format&fit=crop&w=800&q=80",
//   },
//   {
//     name: "Lunch",
//     image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
//   },
//   {
//     name: "Dinner",
//     image: "https://images.unsplash.com/photo-1543352634-4bce0e8a03c1?auto=format&fit=crop&w=800&q=80",
//   },
//   {
//     name: "Desserts",
//     image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80",
//   },
// ];

// function Category() {
//   return (
//     <section className="py-20 bg-gray-50">
//       <div className="max-w-7xl mx-auto px-6">
//         <h2 className="text-3xl font-bold text-gray-800 mb-10 text-center">
//           Explore Categories
//         </h2>
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
//           {categories.map((category) => (
//             <div
//               key={category.name}
//               className="relative rounded-2xl overflow-hidden shadow-lg group cursor-pointer"
//             >
//               <img
//                 src={category.image}
//                 alt={category.name}
//                 className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
//               />
//               <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
//                 <h3 className="text-white text-xl font-semibold">
//                   {category.name}
//                 </h3>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// export default Category;
