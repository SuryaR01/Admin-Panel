// import React, { useState } from "react";
// import { FaStar, FaSearch } from "react-icons/fa";
// import { Link, useNavigate } from "react-router-dom";
// import { useMenu } from "../../Context/menuContext";

// const categories = [
//   "T-Shirts",
//   "Shirts",
//   "Dresses",
//   "Jeans",
//   "Trousers",
//   "Jackets",
//   "Ethnic",
//   "Sportswear",
//   "Kids",
//   "Accessories",
// ];
// const priceRanges = [
//   "₹200 - ₹500",
//   "₹500 - ₹1000",
//   "₹1000 - ₹2000",
//   "Above ₹2000",
// ];
// const ratings = [5, 4, 3, 2, 1];
// const promos = [
//   "Summer Sale",
//   "Flat 50% Off",
//   "Buy 2 Get 1",
//   "Clearance",
//   "New Arrival",
// ];

// const AllMenus = () => {
//   const { menus } = useMenu();
//   const [search, setSearch] = useState("");
//   const [selectedCategories, setSelectedCategories] = useState([]);
//   const [selectedPriceRange, setSelectedPriceRange] = useState("");
//   const [selectedRating, setSelectedRating] = useState(null);
//   const [selectedPromos, setSelectedPromos] = useState([]);
//   const [sortBy, setSortBy] = useState("popular");

//   const navigate = useNavigate();

//   const toggleCheckbox = (item, list, setList) => {
//     setList((prev) =>
//       prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
//     );
//   };

//   const filteredProducts = menus.filter((product) => {
//     const matchesSearch = product.name
//       .toLowerCase()
//       .includes(search.toLowerCase());
//     const matchesCategory =
//       selectedCategories.length === 0 ||
//       selectedCategories.includes(product.category);
//     const matchesPromo =
//       selectedPromos.length === 0 ||
//       (product.tags && selectedPromos.some((p) => product.tags.includes(p)));
//     const matchesRating =
//       !selectedRating || Math.floor(product.rating) === selectedRating;

//     let matchesPrice = true;
//     if (selectedPriceRange) {
//       const price = product.offer_price;
//       if (selectedPriceRange === "₹200 - ₹500")
//         matchesPrice = price >= 200 && price <= 500;
//       else if (selectedPriceRange === "₹500 - ₹1000")
//         matchesPrice = price > 500 && price <= 1000;
//       else if (selectedPriceRange === "₹1000 - ₹2000")
//         matchesPrice = price > 1000 && price <= 2000;
//       else if (selectedPriceRange === "Above ₹2000")
//         matchesPrice = price > 2000;
//     }

//     return (
//       matchesSearch &&
//       matchesCategory &&
//       matchesPrice &&
//       matchesRating &&
//       matchesPromo
//     );
//   });

//   const sortedProducts = [...filteredProducts].sort((a, b) => {
//     if (sortBy === "priceLow") return a.offer_price - b.offer_price;
//     if (sortBy === "priceHigh") return b.offer_price - a.offer_price;
//     return b.rating - a.rating;
//   });

//   return (
//     <div className="flex gap-3 min-h-screen ">
//       <aside className="w-64 p-6 bg-white shadow rounded-2xl hidden md:block">
//         <h2 className="text-xl font-bold text-gray-800 mb-6">Filters</h2>

//         <div className="mb-6">
//           <h3 className="text-md font-semibold text-gray-700 mb-3">Category</h3>
//           <div className="flex flex-wrap gap-2">
//             {categories.map((cat) => (
//               <label key={cat} className="text-sm text-gray-600">
//                 <input
//                   type="checkbox"
//                   checked={selectedCategories.includes(cat)}
//                   onChange={() =>
//                     toggleCheckbox(
//                       cat,
//                       selectedCategories,
//                       setSelectedCategories
//                     )
//                   }
//                   className="mr-2"
//                 />
//                 {cat}
//               </label>
//             ))}
//           </div>
//         </div>

//         <div className="mb-6">
//           <h3 className="text-md font-semibold text-gray-700 mb-3">Price</h3>
//           {priceRanges.map((range) => (
//             <label key={range} className="block text-sm text-gray-600">
//               <input
//                 type="radio"
//                 name="price"
//                 checked={selectedPriceRange === range}
//                 onChange={() => setSelectedPriceRange(range)}
//                 className="mr-2"
//               />
//               {range}
//             </label>
//           ))}
//         </div>

//         <div className="mb-6">
//           <h3 className="text-md font-semibold text-gray-700 mb-3">Rating</h3>
//           {ratings.map((rate) => (
//             <label key={rate} className="block text-sm text-gray-600">
//               <input
//                 type="radio"
//                 name="rating"
//                 checked={selectedRating === rate}
//                 onChange={() => setSelectedRating(rate)}
//                 className="mr-2"
//               />
//               {[...Array(rate)].map((_, i) => (
//                 <FaStar key={i} className="text-yellow-400 inline" />
//               ))}
//             </label>
//           ))}
//         </div>

//         <div className="mb-6">
//           <h3 className="text-md font-semibold text-gray-700 mb-3">Promos</h3>
//           {promos.map((promo) => (
//             <label key={promo} className="block text-sm text-gray-600">
//               <input
//                 type="checkbox"
//                 checked={selectedPromos.includes(promo)}
//                 onChange={() =>
//                   toggleCheckbox(promo, selectedPromos, setSelectedPromos)
//                 }
//                 className="mr-2"
//               />
//               {promo}
//             </label>
//           ))}
//         </div>
//       </aside>

//       <main className="flex-1 p-4 bg-white rounded-lg shadow">
//         <div className="flex justify-between items-center mb-6">
//           <div className="relative w-full max-w-md">
//             <FaSearch className="absolute top-1/2 left-3 transform -translate-y-1/2 text-gray-400" />
//             <input
//               type="text"
//               placeholder="Search for clothing"
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               className="w-full border border-gray-300 rounded-md py-2 pl-10 pr-4"
//             />
//           </div>
//           <select
//             value={sortBy}
//             onChange={(e) => setSortBy(e.target.value)}
//             className="ml-4 px-4 py-2 rounded bg-black text-white"
//           >
//             <option value="popular">Most Popular</option>
//             <option value="priceLow">Price: Low to High</option>
//             <option value="priceHigh">Price: High to Low</option>
//           </select>
//         </div>

//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
//           {sortedProducts.map((product) => (
//             <button
//               key={product.id}
//               onClick={() =>
//                 navigate(`/productdetails/${product.id}`, { state: product })
//               }
//               className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition block"
//             >
//               <img
//                 src={product.images?.[0]}
//                 alt={product.name}
//                 className="w-full h-60 object-cover rounded-md mb-3"
//               />
//               <h3 className="text-lg font-semibold line-clamp-1">
//                 {product.name}
//               </h3>
//               <p className="text-sm text-gray-500">{product.category}</p>
//               <div className="flex items-center justify-between mt-2">
//                 <span className="text-yellow-500 flex items-center gap-1 text-sm">
//                   <FaStar /> {product.rating}
//                 </span>
//                 <div className="text-right">
//                   <span className="text-sm text-gray-400 line-through mr-1">
//                     ₹{product.price}
//                   </span>
//                   <span className="font-bold text-orange-600">
//                     ₹{product.offer_price}
//                   </span>
//                 </div>
//               </div>
//             </button>
//           ))}
//         </div>
//       </main>
//     </div>
//   );
// };

// export default AllMenus;



// import React, { useState } from "react";
// import { FaStar, FaSearch, FaFilter } from "react-icons/fa";
// import { Link, useNavigate } from "react-router-dom";
// import { useMenu } from "../../Context/menuContext";

// const categories = [
//   "T-Shirts", "Shirts", "Dresses", "Jeans", "Trousers",
//   "Jackets", "Ethnic", "Sportswear", "Kids", "Accessories",
// ];
// const priceRanges = [
//   "₹200 - ₹500", "₹500 - ₹1000", "₹1000 - ₹2000", "Above ₹2000",
// ];
// const ratings = [5, 4, 3, 2, 1];
// const promos = [
//   "Summer Sale", "Flat 50% Off", "Buy 2 Get 1", "Clearance", "New Arrival",
// ];

// const AllMenus = () => {
//   const { menus } = useMenu();
//   const [search, setSearch] = useState("");
//   const [selectedCategories, setSelectedCategories] = useState([]);
//   const [selectedPriceRange, setSelectedPriceRange] = useState("");
//   const [selectedRating, setSelectedRating] = useState(null);
//   const [selectedPromos, setSelectedPromos] = useState([]);
//   const [sortBy, setSortBy] = useState("popular");
//   const [showFilters, setShowFilters] = useState(false);

//   const navigate = useNavigate();

//   const toggleCheckbox = (item, list, setList) => {
//     setList((prev) =>
//       prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
//     );
//   };

//   const filteredProducts = menus.filter((product) => {
//     const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase());
//     const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(product.category);
//     const matchesPromo = selectedPromos.length === 0 || (product.tags && selectedPromos.some((p) => product.tags.includes(p)));
//     const matchesRating = !selectedRating || Math.floor(product.rating) === selectedRating;

//     let matchesPrice = true;
//     if (selectedPriceRange) {
//       const price = product.offer_price;
//       if (selectedPriceRange === "₹200 - ₹500")
//         matchesPrice = price >= 200 && price <= 500;
//       else if (selectedPriceRange === "₹500 - ₹1000")
//         matchesPrice = price > 500 && price <= 1000;
//       else if (selectedPriceRange === "₹1000 - ₹2000")
//         matchesPrice = price > 1000 && price <= 2000;
//       else if (selectedPriceRange === "Above ₹2000")
//         matchesPrice = price > 2000;
//     }

//     return (
//       matchesSearch &&
//       matchesCategory &&
//       matchesPrice &&
//       matchesRating &&
//       matchesPromo
//     );
//   });

//   const sortedProducts = [...filteredProducts].sort((a, b) => {
//     if (sortBy === "priceLow") return a.offer_price - b.offer_price;
//     if (sortBy === "priceHigh") return b.offer_price - a.offer_price;
//     return b.rating - a.rating;
//   });

//   return (
//     <div className="flex gap-3 min-h-screen bg-gray-50">
//       {/* Sidebar Filters */}
//       {showFilters && (
//         <aside className="w-60 p-6 bg-white shadow rounded-2xl hidden md:block">
//           <h2 className="text-xl font-bold text-gray-800 mb-6">Filters</h2>

//           {/* Category Filter */}
//           <div className="mb-6">
//             <h3 className="text-md font-semibold text-gray-700 mb-3">Category</h3>
//             <div className="flex flex-wrap gap-2">
//               {categories.map((cat) => (
//                 <label key={cat} className="text-sm text-gray-600">
//                   <input
//                     type="checkbox"
//                     checked={selectedCategories.includes(cat)}
//                     onChange={() => toggleCheckbox(cat, selectedCategories, setSelectedCategories)}
//                     className="mr-2"
//                   />
//                   {cat}
//                 </label>
//               ))}
//             </div>
//           </div>

//           {/* Price Filter */}
//           <div className="mb-6">
//             <h3 className="text-md font-semibold text-gray-700 mb-3">Price</h3>
//             {priceRanges.map((range) => (
//               <label key={range} className="block text-sm text-gray-600">
//                 <input
//                   type="radio"
//                   name="price"
//                   checked={selectedPriceRange === range}
//                   onChange={() => setSelectedPriceRange(range)}
//                   className="mr-2"
//                 />
//                 {range}
//               </label>
//             ))}
//           </div>

//           {/* Rating Filter */}
//           <div className="mb-6">
//             <h3 className="text-md font-semibold text-gray-700 mb-3">Rating</h3>
//             {ratings.map((rate) => (
//               <label key={rate} className="block text-sm text-gray-600">
//                 <input
//                   type="radio"
//                   name="rating"
//                   checked={selectedRating === rate}
//                   onChange={() => setSelectedRating(rate)}
//                   className="mr-2"
//                 />
//                 {[...Array(rate)].map((_, i) => (
//                   <FaStar key={i} className="text-yellow-400 inline" />
//                 ))}
//               </label>
//             ))}
//           </div>

//           {/* Promo Filter */}
//           <div className="mb-6">
//             <h3 className="text-md font-semibold text-gray-700 mb-3">Promos</h3>
//             {promos.map((promo) => (
//               <label key={promo} className="block text-sm text-gray-600">
//                 <input
//                   type="checkbox"
//                   checked={selectedPromos.includes(promo)}
//                   onChange={() => toggleCheckbox(promo, selectedPromos, setSelectedPromos)}
//                   className="mr-2"
//                 />
//                 {promo}
//               </label>
//             ))}
//           </div>
//         </aside>
//       )}

//       {/* Main Content */}
//       <main className="flex-1 p-4 bg-white rounded-lg shadow">
//         <div className="flex justify-between items-center mb-6 flex-wrap gap-4">
//           {/* Search Input */}
//           <div className="relative w-full max-w-md">
//             <FaSearch className="absolute top-1/2 left-3 transform -translate-y-1/2 text-gray-400" />
//             <input
//               type="text"
//               placeholder="Search for clothing"
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               className="w-full border border-gray-300 rounded-md py-2 pl-10 pr-4"
//             />
//           </div>

//           <div className="flex gap-3">
//             {/* Sort Select */}
//             <select
//               value={sortBy}
//               onChange={(e) => setSortBy(e.target.value)}
//               className="px-4 py-2 rounded bg-black text-white"
//             >
//               <option value="popular">Most Popular</option>
//               <option value="priceLow">Price: Low to High</option>
//               <option value="priceHigh">Price: High to Low</option>
//             </select>

//             {/* Filter Toggle Button */}
//             <button
//               className="flex items-center gap-2 text-sm bg-gray-100 px-4 py-2 rounded hover:bg-gray-200"
//               onClick={() => setShowFilters((prev) => !prev)}
//             >
//               <FaFilter />
//               Filters
//             </button>
//           </div>
//         </div>

//         {/* Product Grid */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
//           {sortedProducts.map((product) => (
//             <button
//               key={product.id}
//               onClick={() =>
//                 navigate(`/productdetails/${product.id}`, { state: product })
//               }
//               className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition block"
//             >
//               <img
//                 src={product.images?.[0]}
//                 alt={product.name}
//                 className="w-full h-60 object-cover rounded-md mb-3"
//               />
//               <h3 className="text-lg font-semibold line-clamp-1">
//                 {product.name}
//               </h3>
//               <p className="text-sm text-gray-500">{product.category}</p>
//               <div className="flex items-center justify-between mt-2">
//                 <span className="text-yellow-500 flex items-center gap-1 text-sm">
//                   <FaStar /> {product.rating}
//                 </span>
//                 <div className="text-right">
//                   <span className="text-sm text-gray-400 line-through mr-1">
//                     ₹{product.price}
//                   </span>
//                   <span className="font-bold text-orange-600">
//                     ₹{product.offer_price}
//                   </span>
//                 </div>
//               </div>
//             </button>
//           ))}
//         </div>
//       </main>
//     </div>
//   );
// };

// export default AllMenus;



import React, { useState, useEffect } from "react";
import { FaStar, FaSearch, FaFilter } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { useMenu } from "../../Context/menuContext";

const categories = [
  "T-Shirts", "Shirts", "Dresses", "Jeans", "Trousers",
  "Jackets", "Ethnic", "Sportswear", "Kids", "Accessories",
];
const priceRanges = [
  "₹200 - ₹500", "₹500 - ₹1000", "₹1000 - ₹2000", "Above ₹2000",
];
const ratings = [5, 4, 3, 2, 1];
const promos = [
  "Summer Sale", "Flat 50% Off", "Buy 2 Get 1", "Clearance", "New Arrival",
];

const AllMenus = () => {
  const { menus } = useMenu();
  const [search, setSearch] = useState("");
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedPriceRange, setSelectedPriceRange] = useState("");
  const [selectedRating, setSelectedRating] = useState(null);
  const [selectedPromos, setSelectedPromos] = useState([]);
  const [sortBy, setSortBy] = useState("popular");
  const [showFilters, setShowFilters] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    document.body.style.overflow = showFilters ? "hidden" : "auto";
  }, [showFilters]);

  const toggleCheckbox = (item, list, setList) => {
    setList((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  const filteredProducts = menus.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(product.category);
    const matchesPromo = selectedPromos.length === 0 || (product.tags && selectedPromos.some((p) => product.tags.includes(p)));
    const matchesRating = !selectedRating || Math.floor(product.rating) === selectedRating;

    let matchesPrice = true;
    if (selectedPriceRange) {
      const price = product.offer_price;
      if (selectedPriceRange === "₹200 - ₹500")
        matchesPrice = price >= 200 && price <= 500;
      else if (selectedPriceRange === "₹500 - ₹1000")
        matchesPrice = price > 500 && price <= 1000;
      else if (selectedPriceRange === "₹1000 - ₹2000")
        matchesPrice = price > 1000 && price <= 2000;
      else if (selectedPriceRange === "Above ₹2000")
        matchesPrice = price > 2000;
    }

    return (
      matchesSearch &&
      matchesCategory &&
      matchesPrice &&
      matchesRating &&
      matchesPromo
    );
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === "priceLow") return a.offer_price - b.offer_price;
    if (sortBy === "priceHigh") return b.offer_price - a.offer_price;
    return b.rating - a.rating;
  });

  const FilterContent = () => (
    <>
      {/* Category Filter */}
      <div className="mb-6">
        <h3 className="text-md font-semibold text-gray-700 mb-3">Category</h3>
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <label key={cat} className="text-sm text-gray-600">
              <input
                type="checkbox"
                checked={selectedCategories.includes(cat)}
                onChange={() => toggleCheckbox(cat, selectedCategories, setSelectedCategories)}
                className="mr-2"
              />
              {cat}
            </label>
          ))}
        </div>
      </div>

      {/* Price Filter */}
      <div className="mb-6">
        <h3 className="text-md font-semibold text-gray-700 mb-3">Price</h3>
        {priceRanges.map((range) => (
          <label key={range} className="block text-sm text-gray-600">
            <input
              type="radio"
              name="price"
              checked={selectedPriceRange === range}
              onChange={() => setSelectedPriceRange(range)}
              className="mr-2"
            />
            {range}
          </label>
        ))}
      </div>

      {/* Rating Filter */}
      <div className="mb-6">
        <h3 className="text-md font-semibold text-gray-700 mb-3">Rating</h3>
        {ratings.map((rate) => (
          <label key={rate} className="block text-sm text-gray-600">
            <input
              type="radio"
              name="rating"
              checked={selectedRating === rate}
              onChange={() => setSelectedRating(rate)}
              className="mr-2"
            />
            {[...Array(rate)].map((_, i) => (
              <FaStar key={i} className="text-yellow-400 inline" />
            ))}
          </label>
        ))}
      </div>

      {/* Promo Filter */}
      <div className="mb-6">
        <h3 className="text-md font-semibold text-gray-700 mb-3">Promos</h3>
        {promos.map((promo) => (
          <label key={promo} className="block text-sm text-gray-600">
            <input
              type="checkbox"
              checked={selectedPromos.includes(promo)}
              onChange={() => toggleCheckbox(promo, selectedPromos, setSelectedPromos)}
              className="mr-2"
            />
            {promo}
          </label>
        ))}
      </div>
    </>
  );

  return (
    <div className="flex gap-3 min-h-screen bg-gray-50 relative">
      {/* Sidebar (Responsive) */}
      {showFilters && (
        <>
          {/* Overlay on small screens */}
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
            onClick={() => setShowFilters(false)}
          ></div>

          <aside className="fixed md:static top-0 left-0 z-40 w-72 md:w-60 h-full md:h-auto bg-white shadow md:shadow-none p-6 overflow-y-auto md:rounded-2xl transition-all duration-300">
            <div className="flex justify-between items-center md:block mb-4 md:mb-6">
              <h2 className="text-xl font-bold text-gray-800">Filters</h2>
              <button
                className="md:hidden text-2xl text-gray-500"
                onClick={() => setShowFilters(false)}
              >
                ×
              </button>
            </div>
            <FilterContent />
          </aside>
        </>
      )}

      {/* Main Content */}
      <main className="flex-1 p-4 bg-white rounded-lg shadow transition-all duration-300">
        <div className="flex justify-between items-center mb-6 flex-wrap gap-4">
          {/* Search Input */}
          <div className="relative w-full max-w-md">
            <FaSearch className="absolute top-1/2 left-3 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search for clothing"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full border border-gray-300 rounded-md py-2 pl-10 pr-4"
            />
          </div>

          <div className="flex gap-3">
            {/* Sort Select */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 rounded bg-black text-white"
            >
              <option value="popular">Most Popular</option>
              <option value="priceLow">Price: Low to High</option>
              <option value="priceHigh">Price: High to Low</option>
            </select>

            {/* Filter Toggle Button (All Screens) */}
            <button
              className="flex items-center gap-2 text-sm bg-gray-100 px-4 py-2 rounded hover:bg-gray-200"
              onClick={() => setShowFilters((prev) => !prev)}
            >
              <FaFilter />
              {showFilters ? "Hide Filters" : "Show Filters"}
            </button>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
          {sortedProducts.map((product) => (
            <button
              key={product.id}
              onClick={() =>
                navigate(`/productdetails/${product.id}`, { state: product })
              }
              className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition block"
            >
              <img
                src={product.images?.[0]}
                alt={product.name}
                className="w-full h-60 object-cover rounded-md mb-3"
              />
              <h3 className="text-lg font-semibold line-clamp-1">
                {product.name}
              </h3>
              <p className="text-sm text-gray-500">{product.category}</p>
              <div className="flex items-center justify-between mt-2">
                <span className="text-yellow-500 flex items-center gap-1 text-sm">
                  <FaStar /> {product.rating}
                </span>
                <div className="text-right">
                  <span className="text-sm text-gray-400 line-through mr-1">
                    ₹{product.price}
                  </span>
                  <span className="font-bold text-orange-600">
                    ₹{product.offer_price}
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </main>
    </div>
  );
};

export default AllMenus;
