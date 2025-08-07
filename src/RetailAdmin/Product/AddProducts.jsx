// import React, { useState, useEffect } from 'react';
// import { FaPlus } from 'react-icons/fa';

// const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
// const genders = ['Men', 'Woman', 'Unisex', 'Kids'];
// const discountTypes = ['Chinese New Year Discount', 'Summer Sale', 'Clearance'];
// const colorOptions = ['Green', 'Black', 'White', 'Grey', 'Red'];

// const AddProduct = () => {
//   const [product, setProduct] = useState({
//     name: '',
//     description: '',
//     sizes: {},
//     gender: '',
//     price: '',
//     stock: '',
//     discount: '',
//     discountType: '',
//     category: '',
//     images: [],
//     color: ''
//   });

//   const handleChange = (field, value) => {
//     setProduct(prev => ({ ...prev, [field]: value }));
//   };

//   const toggleSize = size => {
//     setProduct(prev => {
//       const updatedSizes = { ...prev.sizes };
//       if (updatedSizes[size]) {
//         delete updatedSizes[size];
//       } else {
//         updatedSizes[size] = 1;
//       }
//       return { ...prev, sizes: updatedSizes };
//     });
//   };

//   const updateSizeQty = (size, qty) => {
//     setProduct(prev => ({
//       ...prev,
//       sizes: { ...prev.sizes, [size]: qty },
//     }));
//   };

//   const handleImageUpload = (e) => {
//     const files = Array.from(e.target.files);
//     const readers = files.map(file => new Promise(resolve => {
//       const reader = new FileReader();
//       reader.onload = e => resolve(e.target.result);
//       reader.readAsDataURL(file);
//     }));
//     Promise.all(readers).then(images => {
//       setProduct(prev => ({ ...prev, images: [...prev.images, ...images].slice(0, 5) }));
//     });
//   };

//   return (
//     <div className='min-h-screen'>

// <div className="p-0 max-w-7xl mx-auto space-y-6">

//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//         <div className="lg:col-span-2 space-y-6">
//           <div className="bg-white rounded-xl p-5 shadow space-y-4">
//             <h3 className="font-semibold">General Information</h3>
//             <input
//               type="text"
//               placeholder="Name Product"
//               value={product.name}
//               onChange={e => handleChange('name', e.target.value)}
//               className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//             />
//             <textarea
//               placeholder="Description Product"
//               value={product.description}
//               onChange={e => handleChange('description', e.target.value)}
//               className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//             ></textarea>

//             <div className="flex flex-wrap gap-4">
//               {sizes.map(size => (
//                 <div key={size} className="flex flex-col items-start gap-1">
//                   <button
//                     onClick={() => toggleSize(size)}
//                     className={`px-4 py-1 border rounded text-sm ${
//                       product.sizes[size] ? 'bg-green-500 text-white' : ''
//                     }`}
//                   >
//                     {size}
//                   </button>
//                   {product.sizes[size] !== undefined && (
//                     <input
//                       type="number"
//                       min="1"
//                       value={product.sizes[size]}
//                       onChange={e => updateSizeQty(size, parseInt(e.target.value))}
//                       className="border rounded px-2 py-1 w-16 bg-gray-50"
//                       placeholder="Qty"
//                     />
//                   )}
//                 </div>
//               ))}
//             </div>

//             <div className="flex gap-6 mt-4">
//               {genders.map(gender => (
//                 <label key={gender} className="flex items-center gap-2">
//                   <input
//                     type="radio"
//                     name="gender"
//                     checked={product.gender === gender}
//                     onChange={() => handleChange('gender', gender)}
//                   />
//                   {gender}
//                 </label>
//               ))}
//             </div>

//             <div className="mt-4">
//               <label className="block text-sm font-medium text-gray-700 mb-1">Color</label>
//               <select
//                 value={product.color}
//                 onChange={e => handleChange('color', e.target.value)}
//                 className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//               >
//                 <option value="">Select Color</option>
//                 {colorOptions.map((color, idx) => (
//                   <option key={idx} value={color}>{color}</option>
//                 ))}
//               </select>
//             </div>
//           </div>

//           <div className="bg-white rounded-xl p-5 shadow space-y-4">
//             <h3 className="font-semibold">Pricing And Stock</h3>
//             <div className="grid grid-cols-2 gap-4">
//               <input
//                 type="text"
//                 placeholder="Base Pricing"
//                 value={product.price}
//                 onChange={e => handleChange('price', e.target.value)}
//                 className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//               />
//               <input
//                 type="text"
//                 placeholder="Stock"
//                 value={product.stock}
//                 onChange={e => handleChange('stock', e.target.value)}
//                 className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//               />
//               <input
//                 type="text"
//                 placeholder="Discount"
//                 value={product.discount}
//                 onChange={e => handleChange('discount', e.target.value)}
//                 className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//               />
//               <select
//                 value={product.discountType}
//                 onChange={e => handleChange('discountType', e.target.value)}
//                 className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//               >
//                 <option value="">Select Discount Type</option>
//                 {discountTypes.map((type, idx) => (
//                   <option key={idx} value={type}>{type}</option>
//                 ))}
//               </select>
//             </div>
//           </div>
//            <button className="bg-bgcolor text-black font-bold rounded px-4 py-3 text-md flex items-center gap-1">
//             <FaPlus /> Add Product
//           </button>
//         </div>

//         <div className="space-y-6">
//           <div className="bg-white rounded-xl p-5 shadow">
//             <h3 className="font-semibold mb-3">Upload Img</h3>
//             <input
//               type="file"
//               accept="image/*"
//               multiple
//               onChange={handleImageUpload}
//               className="mb-4 bg-gray-50 w-full rounded px-3 py-2"
//             />
//             {product.images.length > 0 && (
//               <div>
//                 <img
//                   src={product.images[0]}
//                   alt="Main Preview"
//                   className="w-full h-64 object-cover rounded-lg border mb-3"
//                 />
//                 <div className="flex gap-2 overflow-x-auto">
//                   {product.images.slice(1).map((img, idx) => (
//                     <img
//                       key={idx}
//                       src={img}
//                       alt={`Preview ${idx + 2}`}
//                       className="w-20 h-20 object-cover rounded-lg border"
//                     />
//                   ))}
//                 </div>
//               </div>
//             )}
//           </div>

//           <div className="bg-white rounded-xl p-5 shadow space-y-4">
//             <h3 className="font-semibold">Category</h3>
//             <input
//               type="text"
//               placeholder="Product Category"
//               value={product.category}
//               onChange={e => handleChange('category', e.target.value)}
//               className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//             />
//             <button className="bg-bgcolor text-black font-bold rounded-full px-4 py-2 text-sm">
//               Add Category
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>

//     </div>
//   );
// };

// export default AddProduct;


// import React, { useState } from 'react';
// import { FaPlus } from 'react-icons/fa';

// const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
// const genders = ['Men', 'Woman', 'Unisex', 'Kids'];
// const discountTypes = ['Chinese New Year Discount', 'Summer Sale', 'Clearance'];
// const colorOptions = ['Green', 'Black', 'White', 'Grey', 'Red'];

// const AddProduct = () => {
//   const [product, setProduct] = useState({
//     name: '',
//     description: '',
//     sizes: {},
//     gender: '',
//     price: '',
//     stock: '',
//     discount: '',
//     discountType: '',
//     category: '',
//     images: [],
//     color: [] // changed from string to array for checkboxes
//   });

//   const handleChange = (field, value) => {
//     setProduct(prev => ({ ...prev, [field]: value }));
//   };

//   const toggleSize = size => {
//     setProduct(prev => {
//       const updatedSizes = { ...prev.sizes };
//       if (updatedSizes[size]) {
//         delete updatedSizes[size];
//       } else {
//         updatedSizes[size] = 1;
//       }
//       return { ...prev, sizes: updatedSizes };
//     });
//   };

//   const updateSizeQty = (size, qty) => {
//     setProduct(prev => ({
//       ...prev,
//       sizes: { ...prev.sizes, [size]: qty },
//     }));
//   };

//   const handleImageUpload = (e) => {
//     const files = Array.from(e.target.files);
//     const readers = files.map(file => new Promise(resolve => {
//       const reader = new FileReader();
//       reader.onload = e => resolve(e.target.result);
//       reader.readAsDataURL(file);
//     }));
//     Promise.all(readers).then(images => {
//       setProduct(prev => ({ ...prev, images: [...prev.images, ...images].slice(0, 5) }));
//     });
//   };

//   const toggleColor = (color) => {
//     setProduct(prev => {
//       const updatedColors = [...prev.color];
//       const index = updatedColors.indexOf(color);
//       if (index > -1) {
//         updatedColors.splice(index, 1);
//       } else {
//         updatedColors.push(color);
//       }
//       return { ...prev, color: updatedColors };
//     });
//   };

//   return (
//     <div className='min-h-screen'>
// <div className="p-0 max-w-7xl mt-10 mx-auto space-y-6">

//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//         <div className="lg:col-span-2 space-y-6">
//           <div className="bg-white rounded-xl p-5 shadow space-y-4">
//             <h3 className="font-semibold">General Information</h3>

//             <label className="block text-sm font-medium text-gray-700">Product Name</label>
//             <input
//               type="text"
//               placeholder="Name Product"
//               value={product.name}
//               onChange={e => handleChange('name', e.target.value)}
//               className="w-full border rounded px-3 py-2 bg-gray-100"
//             />

//             <label className="block text-sm font-medium text-gray-700">Description</label>
//             <textarea
//               placeholder="Description Product"
//               value={product.description}
//               onChange={e => handleChange('description', e.target.value)}
//               className="w-full border rounded px-3 py-2 bg-gray-100"
//             ></textarea>

//             <label className="block text-sm font-medium text-gray-700">Sizes</label>
//             <div className="flex flex-wrap gap-4">
//               {sizes.map(size => (
//                 <div key={size} className="flex flex-col items-start gap-1">
//                   <button
//                     type="button"
//                     onClick={() => toggleSize(size)}
//                     className={`px-4 py-1 border rounded text-sm ${
//                       product.sizes[size] ? 'bg-green-500 text-white' : ''
//                     }`}
//                   >
//                     {size}
//                   </button>
//                   {product.sizes[size] !== undefined && (
//                     <input
//                       type="number"
//                       min="1"
//                       value={product.sizes[size]}
//                       onChange={e => updateSizeQty(size, parseInt(e.target.value))}
//                       className="border rounded px-2 py-1 w-16 bg-gray-100"
//                       placeholder="Qty"
//                     />
//                   )}
//                 </div>
//               ))}
//             </div>

//             <label className="block text-sm font-medium text-gray-700 mt-4">Gender</label>
//             <div className="flex gap-6 mt-2">
//               {genders.map(gender => (
//                 <label key={gender} className="flex items-center gap-2">
//                   <input
//                     type="radio"
//                     name="gender"
//                     checked={product.gender === gender}
//                     onChange={() => handleChange('gender', gender)}
//                   />
//                   {gender}
//                 </label>
//               ))}
//             </div>

//             <label className="block text-sm font-medium text-gray-700 mt-4">Color</label>
//             <div className="flex flex-wrap gap-4">
//               {colorOptions.map(color => (
//                 <label key={color} className="flex items-center gap-2">
//                   <input
//                     type="checkbox"
//                     checked={product.color.includes(color)}
//                     onChange={() => toggleColor(color)}
//                   />
//                   <span>{color}</span>
//                 </label>
//               ))}
//             </div>
//           </div>

//           <div className="bg-white rounded-xl p-5 shadow space-y-4">
//             <h3 className="font-semibold">Pricing And Stock</h3>
//             <div className="grid grid-cols-2 gap-4">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Base Price</label>
//                 <input
//                   type="text"
//                   placeholder="Base Pricing"
//                   value={product.price}
//                   onChange={e => handleChange('price', e.target.value)}
//                   className="w-full border rounded px-3 py-2 bg-gray-100"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Stock</label>
//                 <input
//                   type="text"
//                   placeholder="Stock"
//                   value={product.stock}
//                   onChange={e => handleChange('stock', e.target.value)}
//                   className="w-full border rounded px-3 py-2 bg-gray-100"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Discount (%)</label>
//                 <input
//                   type="text"
//                   placeholder="Discount"
//                   value={product.discount}
//                   onChange={e => handleChange('discount', e.target.value)}
//                   className="w-full border rounded px-3 py-2 bg-gray-100"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Discount Type</label>
//                 <select
//                   value={product.discountType}
//                   onChange={e => handleChange('discountType', e.target.value)}
//                   className="w-full border rounded px-3 py-2 bg-gray-100"
//                 >
//                   <option value="">Select Discount Type</option>
//                   {discountTypes.map((type, idx) => (
//                     <option key={idx} value={type}>{type}</option>
//                   ))}
//                 </select>
//               </div>
//             </div>
//           </div>

//           <button className="bg-gray text-white rounded px-4 py-3 text-md flex items-center gap-1">
//             Add Product
//           </button>
//         </div>

//         <div className="space-y-6">
//           <div className="bg-white rounded-xl p-5 shadow">
//             <h3 className="font-semibold mb-3">Upload Images</h3>
//             <input
//               type="file"
//               accept="image/*"
//               multiple
//               onChange={handleImageUpload}
//               className="mb-4 bg-gray-100 w-full rounded px-3 py-2"
//             />
//             {product.images.length > 0 && (
//               <div>
//                 <img
//                   src={product.images[0]}
//                   alt="Main Preview"
//                   className="w-full h-64 object-cover rounded-lg border mb-3"
//                 />
//                 <div className="flex gap-2 overflow-x-auto">
//                   {product.images.slice(1).map((img, idx) => (
//                     <img
//                       key={idx}
//                       src={img}
//                       alt={`Preview ${idx + 2}`}
//                       className="w-20 h-20 object-cover rounded-lg border"
//                     />
//                   ))}
//                 </div>
//               </div>
//             )}
//           </div>

//           <div className="bg-white rounded-xl p-5 shadow space-y-4">
//             <h3 className="font-semibold">Category</h3>
//             <label className="block text-sm font-medium text-gray-700">Product Category</label>
//             <input
//               type="text"
//               placeholder="Product Category"
//               value={product.category}
//               onChange={e => handleChange('category', e.target.value)}
//               className="w-full border rounded px-3 py-2 bg-gray-100"
//             />
//             <button className="bg-green-500 text-white rounded-full px-4 py-2 text-sm">
//               Add Category
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
      
//     </div>
//   );
// };

// export default AddProduct;


import React, { useState } from 'react';
import { FaPlus } from 'react-icons/fa';

const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
const genders = ['Men', 'Woman', 'Unisex', 'Kids'];
const discountTypes = ['Chinese New Year Discount', 'Summer Sale', 'Clearance'];
const colorOptions = ['Green', 'Black', 'White', 'Grey', 'Red'];
const userTypes = ['Retail', 'Wholesale', 'Customer']; // ✅ New User Types

const AddProduct = () => {
  const [product, setProduct] = useState({
    name: '',
    description: '',
    sizes: {},
    gender: '',
    userType: '', // ✅ New field
    pricing: {
      retail: '',
      wholesale: '',
      customer: ''
    },
    stock: '',
    discount: '',
    discountType: '',
    category: '',
    images: [],
    color: []
  });

  const handleChange = (field, value) => {
    if (field.includes('.')) {
      const [mainKey, subKey] = field.split('.');
      setProduct(prev => ({
        ...prev,
        [mainKey]: {
          ...prev[mainKey],
          [subKey]: value
        }
      }));
    } else {
      setProduct(prev => ({ ...prev, [field]: value }));
    }
  };

  const toggleSize = size => {
    setProduct(prev => {
      const updatedSizes = { ...prev.sizes };
      if (updatedSizes[size]) {
        delete updatedSizes[size];
      } else {
        updatedSizes[size] = 1;
      }
      return { ...prev, sizes: updatedSizes };
    });
  };

  const updateSizeQty = (size, qty) => {
    setProduct(prev => ({
      ...prev,
      sizes: { ...prev.sizes, [size]: qty },
    }));
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const readers = files.map(file => new Promise(resolve => {
      const reader = new FileReader();
      reader.onload = e => resolve(e.target.result);
      reader.readAsDataURL(file);
    }));
    Promise.all(readers).then(images => {
      setProduct(prev => ({ ...prev, images: [...prev.images, ...images].slice(0, 5) }));
    });
  };

  const toggleColor = (color) => {
    setProduct(prev => {
      const updatedColors = [...prev.color];
      const index = updatedColors.indexOf(color);
      if (index > -1) {
        updatedColors.splice(index, 1);
      } else {
        updatedColors.push(color);
      }
      return { ...prev, color: updatedColors };
    });
  };

  return (
    <div className='min-h-screen'>
      <div className="p-0 max-w-7xl mt-10 mx-auto space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {/* General Info */}
            <div className="bg-white rounded-xl p-5 shadow space-y-4">
              <h3 className="font-semibold">General Information</h3>

              <label className="block text-sm font-medium text-gray-700">Product Name</label>
              <input
                type="text"
                placeholder="Product Name"
                value={product.name}
                onChange={e => handleChange('name', e.target.value)}
                className="w-full border rounded px-3 py-2 bg-gray-100"
              />

              <label className="block text-sm font-medium text-gray-700">Description</label>
              <textarea
                placeholder="Product Description"
                value={product.description}
                onChange={e => handleChange('description', e.target.value)}
                className="w-full border rounded px-3 py-2 bg-gray-100"
              />

              {/* Sizes */}
              <label className="block text-sm font-medium text-gray-700">Sizes</label>
              <div className="flex flex-wrap gap-4">
                {sizes.map(size => (
                  <div key={size} className="flex flex-col items-start gap-1">
                    <button
                      type="button"
                      onClick={() => toggleSize(size)}
                      className={`px-4 py-1 border rounded text-sm ${product.sizes[size] ? 'bg-green-500 text-white' : ''}`}
                    >
                      {size}
                    </button>
                    {product.sizes[size] !== undefined && (
                      <input
                        type="number"
                        min="1"
                        value={product.sizes[size]}
                        onChange={e => updateSizeQty(size, parseInt(e.target.value))}
                        className="border rounded px-2 py-1 w-16 bg-gray-100"
                        placeholder="Qty"
                      />
                    )}
                  </div>
                ))}
              </div>

              {/* Gender */}
              <label className="block text-sm font-medium text-gray-700 mt-4">Gender</label>
              <div className="flex gap-6 mt-2">
                {genders.map(gender => (
                  <label key={gender} className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="gender"
                      checked={product.gender === gender}
                      onChange={() => handleChange('gender', gender)}
                    />
                    {gender}
                  </label>
                ))}
              </div>

              {/* ✅ User Type */}
              <label className="block text-sm font-medium text-gray-700 mt-4">User Type</label>
              <select
                value={product.userType}
                onChange={e => handleChange('userType', e.target.value)}
                className="w-full border rounded px-3 py-2 bg-gray-100"
              >
                <option value="">Select User Type</option>
                {userTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>

              {/* Color */}
              <label className="block text-sm font-medium text-gray-700 mt-4">Color</label>
              <div className="flex flex-wrap gap-4">
                {colorOptions.map(color => (
                  <label key={color} className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={product.color.includes(color)}
                      onChange={() => toggleColor(color)}
                    />
                    <span>{color}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Pricing & Stock */}
            <div className="bg-white rounded-xl p-5 shadow space-y-4">
              <h3 className="font-semibold">Pricing And Stock</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {['retail', 'wholesale', 'customer'].map(type => (
                  <div key={type}>
                    <label className="block text-sm font-medium text-gray-700 mb-1 capitalize">
                      {type} Price
                    </label>
                    <input
                      type="number"
                      placeholder={`${type} Price`}
                      value={product.pricing[type]}
                      onChange={e => handleChange(`pricing.${type}`, e.target.value)}
                      className="w-full border rounded px-3 py-2 bg-gray-100"
                    />
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-4 mt-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Stock</label>
                  <input
                    type="number"
                    placeholder="Stock"
                    value={product.stock}
                    onChange={e => handleChange('stock', e.target.value)}
                    className="w-full border rounded px-3 py-2 bg-gray-100"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Discount (%)</label>
                  <input
                    type="number"
                    placeholder="Discount"
                    value={product.discount}
                    onChange={e => handleChange('discount', e.target.value)}
                    className="w-full border rounded px-3 py-2 bg-gray-100"
                  />
                </div>

                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Discount Type</label>
                  <select
                    value={product.discountType}
                    onChange={e => handleChange('discountType', e.target.value)}
                    className="w-full border rounded px-3 py-2 bg-gray-100"
                  >
                    <option value="">Select Discount Type</option>
                    {discountTypes.map((type, idx) => (
                      <option key={idx} value={type}>{type}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <button className="bg-gray text-white rounded px-4 py-3 text-md flex items-center gap-2">
              <FaPlus /> Add Product
            </button>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl p-5 shadow">
              <h3 className="font-semibold mb-3">Upload Images</h3>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleImageUpload}
                className="mb-4 bg-gray-100 w-full rounded px-3 py-2"
              />
              {product.images.length > 0 && (
                <div>
                  <img
                    src={product.images[0]}
                    alt="Main Preview"
                    className="w-full h-64 object-cover rounded-lg border mb-3"
                  />
                  <div className="flex gap-2 overflow-x-auto">
                    {product.images.slice(1).map((img, idx) => (
                      <img
                        key={idx}
                        src={img}
                        alt={`Preview ${idx + 2}`}
                        className="w-20 h-20 object-cover rounded-lg border"
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="bg-white rounded-xl p-5 shadow space-y-4">
              <h3 className="font-semibold">Category</h3>
              <label className="block text-sm font-medium text-gray-700">Product Category</label>
              <input
                type="text"
                placeholder="Product Category"
                value={product.category}
                onChange={e => handleChange('category', e.target.value)}
                className="w-full border rounded px-3 py-2 bg-gray-100"
              />
              <button className="bg-green-500 text-white rounded-full px-4 py-2 text-sm">
                Add Category
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddProduct;

