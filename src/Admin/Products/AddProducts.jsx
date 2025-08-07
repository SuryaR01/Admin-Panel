// import React, { useState, useEffect } from 'react';
// import { FaPlus } from 'react-icons/fa';
// import { db } from '../../firebase';
// import { collection, addDoc, getDocs } from 'firebase/firestore';
// import imageCompression from 'browser-image-compression';

// // Static lists
// const sizesList = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
// const genders = ['Men', 'Women', 'Unisex', 'Kids'];
// const discountTypes = ['Chinese New Year Discount', 'Summer Sale', 'Clearance'];
// const colorOptions = ['Green', 'Black', 'White', 'Grey', 'Red'];
// const categoriesList = ["TopWear", "BottomWear", "NightWear", "Sports", "IndianWear", "TraditionalWear", "WinterWear"];
// const ratingOptions = [1, 2, 3, 4, 5];
// const subcategoryOptions = {
//   TopWear: ['T-Shirts', 'Shirts', 'Sweatshirts'],
//   BottomWear: ['Jeans', 'Shorts', 'Track Pants'],
//   NightWear: ['Pyjamas', 'Night Suits'],
//   Sports: ['Activewear', 'Track Suits'],
//   IndianWear: ['Kurtas', 'Kurta Sets'],
//   TraditionalWear: ['Sherwani', 'Dhoti Sets'],
//   WinterWear: ['Jackets', 'Sweaters']
// };

// const AddProduct = () => {
//   const [product, setProduct] = useState({
//     name: '',
//     gender: '',
//     color: '',
//     launched_date: '',
//     sizes: [],
//     mrp: '',
//     offer: '',
//     stock: '',
//     offer_price: '',
//     saved_amount: '',
//     rating: '',
//     discountType: '',
//     category: [],
//     subcategory: {},
//     images: [],
//     description: {
//       about: '',
//       product_details: {
//         Fabric: '',
//         Color: '',
//         Neckline: '',
//         TopLength: '',
//         BottomType: '',
//       },
//       size_fit: {
//         Fit: '',
//         ModelHeight: '',
//         ModelIsWearing: '',
//       },
//       wash_care: [''],
//       shipping_exchange: {
//         Dispatch: '',
//         Delivery: '',
//         ExchangePolicy: '',
//       },
//       manufacturer_info: {
//         Name: '',
//         Address: '',
//       },
//       customer_support: {
//         Company: '',
//         Address: '',
//         Phone: '',
//         Email: '',
//       },
//       note: '',
//     },
//   });

//   const handleChange = (field, value) => {
//     setProduct(prev => ({ ...prev, [field]: value }));
//   };

//   const handleSizeQtyChange = (size, qty) => {
//     setProduct(prev => {
//       const sizes = [...prev.sizes];
//       const index = sizes.findIndex(s => s.size === size);
//       if (!isNaN(qty) && qty > 0) {
//         if (index >= 0) {
//           sizes[index].qty = qty;
//         } else {
//           sizes.push({ size, qty });
//         }
//       } else if (qty === 0 || isNaN(qty)) {
//         if (index >= 0) sizes.splice(index, 1);
//       }
//       return { ...prev, sizes };
//     });
//   };

//   useEffect(() => {
//     const mrpNum = parseFloat(product.mrp);
//     const offerNum = parseFloat(product.offer);
//     if (!isNaN(mrpNum) && !isNaN(offerNum)) {
//       const saved = (mrpNum * offerNum) / 100;
//       const offerPrice = mrpNum - saved;
//       setProduct(prev => ({
//         ...prev,
//         offer_price: offerPrice.toFixed(2),
//         saved_amount: saved.toFixed(2),
//       }));
//     }
//   }, [product.mrp, product.offer]);

//   const toggleCategory = (cat) => {
//     setProduct(prev => {
//       let newCats = [...prev.category];
//       if (newCats.includes(cat)) {
//         newCats = newCats.filter(c => c !== cat);
//         const newSubcat = { ...prev.subcategory };
//         delete newSubcat[cat];
//         return { ...prev, category: newCats, subcategory: newSubcat };
//       } else {
//         return { ...prev, category: [...newCats, cat] };
//       }
//     });
//   };

//   const toggleSubcategory = (cat, subcat) => {
//     setProduct(prev => {
//       const newSubcat = { ...prev.subcategory };
//       if (!newSubcat[cat]) newSubcat[cat] = [];
//       if (newSubcat[cat].includes(subcat)) {
//         newSubcat[cat] = newSubcat[cat].filter(s => s !== subcat);
//       } else {
//         newSubcat[cat].push(subcat);
//       }
//       return { ...prev, subcategory: newSubcat };
//     });
//   };

//   const updateDescriptionField = (field, value) => {
//     setProduct(prev => ({
//       ...prev,
//       description: {
//         ...prev.description,
//         [field]: value,
//       }
//     }));
//   };

//   const updateNestedField = (section, field, value) => {
//     setProduct(prev => ({
//       ...prev,
//       description: {
//         ...prev.description,
//         [section]: {
//           ...prev.description[section],
//           [field]: value,
//         }
//       }
//     }));
//   };

//   const updateWashCare = (index, value) => {
//     const newWashCare = [...product.description.wash_care];
//     newWashCare[index] = value;
//     setProduct(prev => ({
//       ...prev,
//       description: {
//         ...prev.description,
//         wash_care: newWashCare,
//       }
//     }));
//   };

//   const addWashCare = () => {
//     setProduct(prev => ({
//       ...prev,
//       description: {
//         ...prev.description,
//         wash_care: [...prev.description.wash_care, ''],
//       }
//     }));
//   };

//   const removeWashCare = (index) => {
//     const newWashCare = [...product.description.wash_care];
//     newWashCare.splice(index, 1);
//     setProduct(prev => ({
//       ...prev,
//       description: {
//         ...prev.description,
//         wash_care: newWashCare,
//       }
//     }));
//   };

//   const updateManufacturerInfoField = (field, value) => {
//     setProduct(prev => ({
//       ...prev,
//       description: {
//         ...prev.description,
//         manufacturer_info: {
//           ...prev.description.manufacturer_info,
//           [field]: value,
//         },
//       },
//     }));
//   };

//   const updateCustomerSupportField = (field, value) => {
//     setProduct(prev => ({
//       ...prev,
//       description: {
//         ...prev.description,
//         customer_support: {
//           ...prev.description.customer_support,
//           [field]: value,
//         },
//       },
//     }));
//   };

//   const updateShippingExchangeField = (field, value) => {
//     setProduct(prev => ({
//       ...prev,
//       description: {
//         ...prev.description,
//         shipping_exchange: {
//           ...prev.description.shipping_exchange,
//           [field]: value,
//         },
//       },
//     }));
//   };

//   const updateProductDetailsField = (field, value) => {
//     setProduct(prev => ({
//       ...prev,
//       description: {
//         ...prev.description,
//         product_details: {
//           ...prev.description.product_details,
//           [field]: value,
//         },
//       },
//     }));
//   };

//   const updateSizeFitField = (field, value) => {
//     setProduct(prev => ({
//       ...prev,
//       description: {
//         ...prev.description,
//         size_fit: {
//           ...prev.description.size_fit,
//           [field]: value,
//         },
//       },
//     }));
//   };

//   // ✅ Convert & compress images to base64
//   const compressAndConvertImagesToBase64 = async (files) => {
//     const base64Images = [];

//     for (let i = 0; i < files.length; i++) {
//       const compressed = await imageCompression(files[i], {
//         maxSizeMB: 0.2,
//         maxWidthOrHeight: 800,
//         useWebWorker: true,
//       });

//       const base64 = await imageCompression.getDataUrlFromFile(compressed);
//       base64Images.push(base64);
//     }

//     return base64Images;
//   };

//  const generateProductID = async () => {
//   const snapshot = await getDocs(collection(db, 'products'));

//   // Extract numeric parts of IDs like FP001 -> 1
//   const ids = snapshot.docs
//     .map(doc => doc.data().id)
//     .filter(id => typeof id === 'string' && id.startsWith('FP'))
//     .map(id => parseInt(id.replace('FP', '')))
//     .filter(num => !isNaN(num));

//   const max = ids.length > 0 ? Math.max(...ids) : 0;
//   const next = max + 1;

//   return `FP${next.toString().padStart(3, '0')}`;
// };

//   // ✅ Add product to Firestore
//   const handleAddProduct = async () => {
//     try {
//       const id = await generateProductID();
//       const imageFiles = document.querySelector('input[type="file"]').files;
//       const imageArray = Array.from(imageFiles);

//       const base64Images = await compressAndConvertImagesToBase64(imageArray);

//       const data = {
//         ...product,
//         id,
//         images: base64Images, // directly store base64 strings
//         createdAt: new Date().toISOString()
//       };

//       await addDoc(collection(db, 'products'), data);
//       alert(`Product ${id} added successfully!`);
//     } catch (error) {
//       console.error("Error adding product:", error);
//       alert("Failed to add product.");
//     }
//   };

//   return (
//     <div className="p-6 max-w-7xl mx-auto space-y-8 font-sans">
//       <h2 className="text-2xl font-bold mb-6">Add New Product</h2>

//       {/* General Info */}
//       <div className="bg-white rounded-xl p-6 shadow space-y-4">
//         <h3 className="text-xl font-semibold">General Information</h3>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           <div>
//             <label className="block font-medium mb-1">Product Name</label>
//             <input type="text" value={product.name} onChange={e => handleChange('name', e.target.value)} className="w-full border rounded px-3 py-2" />
//           </div>

//           <div>
//             <label className="block font-medium mb-1">Gender</label>
//             <select value={product.gender} onChange={e => handleChange('gender', e.target.value)} className="w-full border rounded px-3 py-2">
//               <option value="">Select Gender</option>
//               {genders.map(g => <option key={g}>{g}</option>)}
//             </select>
//           </div>

//           <div>
//             <label className="block font-medium mb-1">Color</label>
//             <select value={product.color} onChange={e => handleChange('color', e.target.value)} className="w-full border rounded px-3 py-2">
//               <option value="">Select Color</option>
//               {colorOptions.map(c => <option key={c}>{c}</option>)}
//             </select>
//           </div>

//           <div>
//             <label className="block font-medium mb-1">Launch Date</label>
//             <input type="date" value={product.launched_date} onChange={e => handleChange('launched_date', e.target.value)} className="w-full border rounded px-3 py-2" />
//           </div>

//           {/* ✅ Sizes with quantity input */}
//           <div className="md:col-span-2">
//             <label className="block font-medium mb-1">Sizes & Quantity</label>
//             <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
//               {sizesList.map(size => {
//                 const existing = product.sizes.find(s => s.size === size);
//                 return (
//                   <div key={size}>
//                     <label className="block text-sm font-medium">{size}</label>
//                     <input
//                       type="number"
//                       placeholder="Qty"
//                       min="0"
//                       value={existing ? existing.qty : ''}
//                       onChange={(e) => handleSizeQtyChange(size, parseInt(e.target.value))}
//                       className="w-full border px-3 py-1 rounded"
//                     />
//                   </div>
//                 );
//               })}
//             </div>
//           </div>

//           <div>
//             <label className="block font-medium mb-1">Rating</label>
//             <select value={product.rating} onChange={e => handleChange('rating', e.target.value)} className="w-full border rounded px-3 py-2">
//               <option value="">Select Rating</option>
//               {ratingOptions.map(r => <option key={r}>{r}</option>)}
//             </select>
//           </div>
//         </div>
//       </div>

//       {/* Pricing */}
//       <div className="bg-white rounded-xl p-6 shadow space-y-4">
//         <h3 className="text-xl font-semibold">Pricing and Stock</h3>
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
//           {['mrp', 'offer', 'offer_price', 'saved_amount', 'stock'].map(field => (
//             <div key={field}>
//               <label className="block font-medium mb-1">{field.replace('_', ' ').toUpperCase()}</label>
//               <input
//                 type="number"
//                 readOnly={['offer_price', 'saved_amount'].includes(field)}
//                 value={product[field]}
//                 onChange={e => handleChange(field, e.target.value)}
//                 className={`w-full border rounded px-3 py-2 ${['offer_price', 'saved_amount'].includes(field) ? 'bg-gray-100' : ''}`}
//               />
//             </div>
//           ))}
//           <div>
//             <label className="block font-medium mb-1">Discount Type</label>
//             <select value={product.discountType} onChange={e => handleChange('discountType', e.target.value)} className="w-full border rounded px-3 py-2">
//               <option value="">Select Discount Type</option>
//               {discountTypes.map(dt => <option key={dt}>{dt}</option>)}
//             </select>
//           </div>
//         </div>
//       </div>

//       {/* ✅ Category & Subcategory */}
//       <div className="bg-white rounded-xl p-6 shadow space-y-4">
//         <h3 className="text-xl font-semibold">Category and Subcategory</h3>
//         <div className="flex flex-wrap gap-2">
//           {categoriesList.map(cat => (
//             <button key={cat} type="button" onClick={() => toggleCategory(cat)} className={`px-3 py-1 rounded border ${product.category.includes(cat) ? 'bg-green-600 text-white' : ''}`}>
//               {cat}
//             </button>
//           ))}
//         </div>

//         {product.category.map(cat => (
//           <div key={cat} className="mt-4">
//             <h4 className="font-semibold mb-2">Subcategories for {cat}</h4>
//             <div className="flex flex-wrap gap-2">
//               {subcategoryOptions[cat]?.map(subcat => (
//                 <label key={subcat} className="inline-flex items-center">
//                   <input
//                     type="checkbox"
//                     checked={product.subcategory[cat]?.includes(subcat) || false}
//                     onChange={() => toggleSubcategory(cat, subcat)}
//                     className="mr-1"
//                   />
//                   {subcat}
//                 </label>
//               ))}
//             </div>
//           </div>
//         ))}
//       </div>

//     {/* Images Upload */}
//         <div>
//         <label className="block font-medium mb-1">Upload Images</label>
//         <input
//           type="file"
//           accept="image/*"
//           multiple
//           className="w-full border px-3 py-2 rounded"
//         />
//       </div>

//       {/* Description */}
//       <div className="bg-white rounded-xl p-6 shadow space-y-6">
//         <h3 className="text-xl font-semibold">Description</h3>

//         <div>
//           <label className="block font-medium mb-1">About</label>
//           <textarea
//             value={product.description.about}
//             onChange={e => updateDescriptionField('about', e.target.value)}
//             className="w-full border rounded px-3 py-2"
//             rows={3}
//           />
//         </div>

//         {/* Product Details Fieldset */}
// <fieldset className="border rounded p-4 space-y-3">
//   <legend className="font-semibold">Product Details</legend>
//   {product?.description?.product_details &&
//     Object.entries(product.description.product_details).map(([key, val]) => (
//       <div key={key}>
//         <label className="block font-medium mb-1">{key}</label>
//         <input
//           type="text"
//           value={val || ""}
//           onChange={(e) => updateProductDetailsField(key, e.target.value)}
//           className="w-full border rounded px-3 py-2"
//         />
//       </div>
//     ))}
// </fieldset>

// {/* Size & Fit Fieldset */}
// <fieldset className="border rounded p-4 space-y-3">
//   <legend className="font-semibold">Size & Fit</legend>
//   {product?.description?.size_fit &&
//     Object.entries(product.description.size_fit).map(([key, val]) => (
//       <div key={key}>
//         <label className="block font-medium mb-1">{key}</label>
//         <input
//           type="text"
//           value={val || ""}
//           onChange={(e) => updateSizeFitField(key, e.target.value)}
//           className="w-full border rounded px-3 py-2"
//         />
//       </div>
//     ))}
// </fieldset>

//         <fieldset className="border rounded p-4 space-y-3">
//           <legend className="font-semibold">Wash Care</legend>
//           {product.description.wash_care.map((item, idx) => (
//             <div key={idx} className="flex gap-2 items-center">
//               <input
//                 type="text"
//                 value={item}
//                 onChange={e => updateWashCare(idx, e.target.value)}
//                 className="flex-grow border rounded px-3 py-2"
//               />
//               <button
//                 type="button"
//                 onClick={() => removeWashCare(idx)}
//                 className="bg-red-500 text-white px-2 py-1 rounded"
//               >
//                 X
//               </button>
//             </div>
//           ))}
//           <button
//             type="button"
//             onClick={addWashCare}
//             className="mt-2 bg-blue-600 text-white px-4 py-2 rounded"
//           >
//             Add Wash Care Instruction
//           </button>
//         </fieldset>

//         <fieldset className="border rounded p-4 space-y-3">
//   <legend className="font-semibold">Shipping & Exchange</legend>

//   <div>
//     <label className="block font-medium mb-1">Dispatch</label>
//     <input
//       type="text"
//       value={product?.description?.shipping_exchange?.Dispatch || ""}
//       onChange={e => updateShippingExchangeField('Dispatch', e.target.value)}
//       className="w-full border rounded px-3 py-2"
//     />
//   </div>

//   <div>
//     <label className="block font-medium mb-1">Delivery (India)</label>
//     <input
//       type="text"
//       value={product?.description?.shipping_exchange?.Delivery || ""}
//       onChange={e => updateShippingExchangeField('Delivery', e.target.value)}
//       className="w-full border rounded px-3 py-2"
//     />
//   </div>

//   <div>
//     <label className="block font-medium mb-1">Exchange Policy</label>
//     <textarea
//       value={product?.description?.shipping_exchange?.ExchangePolicy || ""}
//       onChange={e => updateShippingExchangeField('ExchangePolicy', e.target.value)}
//       className="w-full border rounded px-3 py-2"
//       rows={2}
//     />
//   </div>
// </fieldset>

// <fieldset className="border rounded p-4 space-y-3">
//   <legend className="font-semibold">Manufacturer Info</legend>

//   <div>
//     <label className="block font-medium mb-1">Name</label>
//     <input
//       type="text"
//       value={product?.description?.manufacturer_info?.Name || ""}
//       onChange={e => updateManufacturerInfoField('Name', e.target.value)}
//       className="w-full border rounded px-3 py-2"
//     />
//   </div>

//   <div>
//     <label className="block font-medium mb-1">Address</label>
//     <input
//       type="text"
//       value={product?.description?.manufacturer_info?.Address || ""}
//       onChange={e => updateManufacturerInfoField('Address', e.target.value)}
//       className="w-full border rounded px-3 py-2"
//     />
//   </div>
// </fieldset>

//         <fieldset className="border rounded p-4 space-y-3">
//   <legend className="font-semibold">Customer Support</legend>

//   {product?.description?.customer_support && (
//     <>
//       <div>
//         <label className="block font-medium mb-1">Company</label>
//         <input
//           type="text"
//           value={product.description.customer_support.Company || ""}
//           onChange={(e) =>
//             updateCustomerSupportField("Company", e.target.value)
//           }
//           className="w-full border rounded px-3 py-2"
//         />
//       </div>

//       <div>
//         <label className="block font-medium mb-1">Address</label>
//         <input
//           type="text"
//           value={product.description.customer_support.Address || ""}
//           onChange={(e) =>
//             updateCustomerSupportField("Address", e.target.value)
//           }
//           className="w-full border rounded px-3 py-2"
//         />
//       </div>

//       <div>
//         <label className="block font-medium mb-1">Phone</label>
//         <input
//           type="text"
//           value={product.description.customer_support.Phone || ""}
//           onChange={(e) =>
//             updateCustomerSupportField("Phone", e.target.value)
//           }
//           className="w-full border rounded px-3 py-2"
//         />
//       </div>

//       <div>
//         <label className="block font-medium mb-1">Email</label>
//         <input
//           type="email"
//           value={product.description.customer_support.Email || ""}
//           onChange={(e) =>
//             updateCustomerSupportField("Email", e.target.value)
//           }
//           className="w-full border rounded px-3 py-2"
//         />
//       </div>
//     </>
//   )}
// </fieldset>

//         <div>
//           <label className="block font-medium mb-1">Note</label>
//           <textarea
//             value={product.description.note}
//             onChange={e => updateDescriptionField('note', e.target.value)}
//             className="w-full border rounded px-3 py-2"
//             rows={3}
//           />
//         </div>
//       </div>

//       <button onClick={handleAddProduct} className="bg-blue-700 text-white rounded px-6 py-3 text-lg flex items-center gap-2 mt-6 mx-auto">
//         <FaPlus /> Add Product
//       </button>
//     </div>
//   );
// };

// export default AddProduct;

import React, { useState, useEffect } from "react";
import { FaPlus } from "react-icons/fa";

const sizes = ["XS", "S", "M", "L", "XL", "XXL"];
const genders = ["Men", "Woman", "Unisex", "Kids"];
const discountTypes = ["Chinese New Year Discount", "Summer Sale", "Clearance"];
const colorOptions = ["Green", "Black", "White", "Grey", "Red"];
const categoriesList = [
  "TopWear",
  "BottomWear",
  "NightWear",
  "Sports",
  "IndianWear",
  "TraditionalWear",
  "WinterWear",
];

const AddProduct = () => {
  const [product, setProduct] = useState({
    name: "",
    sizes: {},
    gender: "",
    price: "",
    stock: "",
    discount: "",
    discountType: "",
    category: [],
    subcategory: {},
    images: [],
    color: "",
    description: {
      about: "",
      product_details: {
        Fabric: "",
        Color: "",
        Neckline: "",
        TopLength: "",
        BottomType: "",
      },
      size_fit: {
        FitType: "",
        SizeOnModel: "",
        ModelHeight: "",
        ModelWears: "",
      },
    },
  });

  const [selectedSizes, setSelectedSizes] = useState([]);
  const [selectedColors, setSelectedColors] = useState([]);
  const [quantities, setQuantities] = useState({});

  const toggleSize = (size) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  const toggleColor = (color) => {
    setSelectedColors((prev) =>
      prev.includes(color) ? prev.filter((c) => c !== color) : [...prev, color]
    );
  };

  const updateQty = (size, color, value) => {
    const key = `${size}-${color}`;
    setQuantities((prev) => ({
      ...prev,
      [key]: isNaN(value) ? "" : Number(value),
    }));
  };

  const handleChange = (field, value) => {
    setProduct((prev) => ({ ...prev, [field]: value }));
  };

  const updateSizeQty = (size, qty) => {
    setProduct((prev) => ({
      ...prev,
      sizes: { ...prev.sizes, [size]: qty },
    }));
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const readers = files.map(
      (file) =>
        new Promise((resolve) => {
          const reader = new FileReader();
          reader.onload = (e) => resolve(e.target.result);
          reader.readAsDataURL(file);
        })
    );
    Promise.all(readers).then((images) => {
      setProduct((prev) => ({
        ...prev,
        images: [...prev.images, ...images].slice(0, 5),
      }));
    });
  };

  // PRICE HANDLE
  React.useEffect(() => {
    const mrpNum = parseFloat(product.mrp);
    const offerNum = parseFloat(product.offer);
    if (!isNaN(mrpNum) && !isNaN(offerNum)) {
      const saved = (mrpNum * offerNum) / 100;
      const offerPrice = mrpNum - saved;
      setProduct((prev) => ({
        ...prev,
        offer_price: offerPrice.toFixed(2),
        saved_amount: saved.toFixed(2),
      }));
    }
  }, [product.mrp, product.offer]);

  // Handle category multi-select
  const toggleCategory = (cat) => {
    setProduct((prev) => {
      let newCats = [...prev.category];
      if (newCats.includes(cat)) {
        newCats = newCats.filter((c) => c !== cat);
        // Also remove subcategory for this category
        const newSubcat = { ...prev.subcategory };
        delete newSubcat[cat];
        return { ...prev, category: newCats, subcategory: newSubcat };
      } else {
        return { ...prev, category: [...newCats, cat] };
      }
    });
  };

  // Handle subcategory multi-select (nested)
  const toggleSubcategory = (cat, subcat) => {
    setProduct((prev) => {
      const newSubcat = { ...prev.subcategory };
      if (!newSubcat[cat]) newSubcat[cat] = [];
      if (newSubcat[cat].includes(subcat)) {
        newSubcat[cat] = newSubcat[cat].filter((s) => s !== subcat);
      } else {
        newSubcat[cat].push(subcat);
      }
      return { ...prev, subcategory: newSubcat };
    });
  };

  // PRODUCT DETAILS

  const updateProductDetailsField = (field, value) => {
    setProduct((prev) => ({
      ...prev,
      description: {
        ...(prev.description || {}),
        product_details: {
          ...(prev.description?.product_details || {}),
          [field]: value,
        },
      },
    }));
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl p-5 shadow space-y-4">
            <h3 className="font-semibold">General Information</h3>
            <input
              type="text"
              placeholder="Name Product"
              value={product.name}
              onChange={(e) => handleChange("name", e.target.value)}
              className="w-full border rounded px-3 py-2 bg-gray-100"
            />
            <textarea
              placeholder="Material"
              value={product.description?.product_details?.material || ""}
              onChange={(e) =>
                updateProductDetailsField("material", e.target.value)
              }
              className="w-full border rounded px-3 py-2 bg-gray-100"
            />

            <div className="space-y-6">
              {/* Size Selection */}
              <div>
                <h2 className="font-semibold mb-2">Select Sizes</h2>
                <div className="flex gap-2 flex-wrap">
                  {sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => toggleSize(size)}
                      className={`px-4 py-1 border rounded ${
                        selectedSizes.includes(size)
                          ? "bg-green-500 text-white"
                          : "bg-white"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Selection */}
              <div>
                <h2 className="font-semibold mb-2">Select Colors</h2>
                <div className="flex gap-2 flex-wrap">
                  {colorOptions.map((color) => (
                    <button
                      key={color}
                      onClick={() => toggleColor(color)}
                      className={`px-4 py-1 border rounded ${
                        selectedColors.includes(color)
                          ? "bg-blue-500 text-white"
                          : "bg-white"
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>

              {/* Show Quantity Table Only if size & color selected */}
              {selectedSizes.length > 0 && selectedColors.length > 0 && (
                <div className="overflow-x-auto mt-4">
                  <table className="table-auto w-full border border-gray-300">
                    <thead>
                      <tr className="bg-gray-100">
                        <th className="border px-4 py-2 text-left">Size</th>
                        {selectedColors.map((color) => (
                          <th
                            key={color}
                            className="border px-4 py-2 text-center"
                          >
                            {color}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {selectedSizes.map((size) => (
                        <tr key={size}>
                          <td className="border px-4 py-2 font-medium">
                            {size}
                          </td>
                          {selectedColors.map((color) => {
                            const key = `${size}-${color}`;
                            return (
                              <td
                                key={color}
                                className="border px-4 py-2 text-center"
                              >
                                <input
                                  type="number"
                                  min="1"
                                  placeholder="Qty"
                                  className="border rounded px-2 py-1 w-20 text-sm"
                                  value={quantities[key] || ""}
                                  onChange={(e) =>
                                    updateQty(
                                      size,
                                      color,
                                      parseInt(e.target.value)
                                    )
                                  }
                                />
                              </td>
                            );
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            <div className="flex gap-6 mt-4">
              {genders.map((gender) => (
                <label key={gender} className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="gender"
                    checked={product.gender === gender}
                    onChange={() => handleChange("gender", gender)}
                  />
                  {gender}
                </label>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow space-y-4">
            <h3 className="text-xl font-semibold">Pricing and Stock</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div>
                <label className="block font-medium mb-1">MRP (₹)</label>
                <input
                  type="number"
                  value={product.mrp}
                  onChange={(e) => handleChange("mrp", e.target.value)}
                  className="w-full border rounded px-3 py-2"
                />
              </div>
              <div>
                <label className="block font-medium mb-1">Offer (%)</label>
                <input
                  type="number"
                  value={product.offer}
                  onChange={(e) => handleChange("offer", e.target.value)}
                  className="w-full border rounded px-3 py-2"
                />
              </div>
              <div>
                <label className="block font-medium mb-1">
                  Offer Price (₹)
                </label>
                <input
                  type="text"
                  value={product.offer_price}
                  readOnly
                  className="w-full border rounded px-3 py-2 bg-gray-200"
                />
              </div>
              <div>
                <label className="block font-medium mb-1">
                  Saved Amount (₹)
                </label>
                <input
                  type="text"
                  value={product.saved_amount}
                  readOnly
                  className="w-full border rounded px-3 py-2 bg-gray-200"
                />
              </div>

              <div>
                <label className="block font-medium mb-1">Stock</label>
                <input
                  type="number"
                  value={product.stock}
                  onChange={(e) => handleChange("stock", e.target.value)}
                  className="w-full border rounded px-3 py-2"
                />
              </div>

              <div>
                <label className="block font-medium mb-1">Discount Type</label>
                <select
                  value={product.discountType}
                  onChange={(e) => handleChange("discountType", e.target.value)}
                  className="w-full border rounded px-3 py-2"
                >
                  <option value="">Select Discount Type</option>
                  {discountTypes.map((dt) => (
                    <option key={dt} value={dt}>
                      {dt}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Category & Subcategory */}
          <div className="bg-white rounded-xl p-6 shadow space-y-4">
            <h3 className="text-xl font-semibold">Category and Subcategory</h3>

            <div className="mb-4">
              <label className="block font-medium mb-2">
                Category (multi-select)
              </label>
              <div className="flex flex-wrap gap-2">
                {categoriesList.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => toggleCategory(cat)}
                    className={`px-3 py-1 rounded text-sm border ${
                      product.category.includes(cat)
                        ? "bg-green-600 text-white"
                        : ""
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {product.category.length > 0 &&
              product.category.map((cat) => (
                <div key={cat} className="mb-4 border p-4 rounded bg-gray-50">
                  <h4 className="font-semibold mb-2">
                    Subcategories for {cat}
                  </h4>

                  {/* For demo: we will provide dummy subcategories per category */}
                  {[
                    "ExampleSub1",
                    "ExampleSub2",
                    "ExampleSub3",
                    "ExampleSub4",
                  ].map((subcat) => (
                    <label
                      key={subcat}
                      className="inline-flex items-center mr-4 mb-2 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={
                          product.subcategory[cat]?.includes(subcat) || false
                        }
                        onChange={() => toggleSubcategory(cat, subcat)}
                        className="mr-1"
                      />
                      {subcat}
                    </label>
                  ))}
                </div>
              ))}
          </div>

          <fieldset className=" rounded p-4 space-y-4 bg-white shadow-xl">
            <legend className="font-semibold text-lg mb-2">
              Shipping & Exchange
            </legend>

            <div>
              <p className="font-medium text-sm text-gray-800">Dispatch:</p>
              <p className="text-sm text-gray-700">Within 1–3 days</p>
            </div>

            <div>
              <p className="font-medium text-sm text-gray-800">
                Delivery (India):
              </p>
              <p className="text-sm text-gray-700">1–5* business days</p>
            </div>

            <div>
              <p className="font-medium text-sm text-gray-800">
                Exchange Policy:
              </p>
              <p className="text-sm text-gray-700">
                If you are not completely satisfied with your purchase, you can
                get an exchange for the products by contacting customer care.
              </p>
            </div>
          </fieldset>

          {/* <div className="grid grid-cols-1 md:grid-cols-2 gap-6"> */}
          {/* Manufacturer Info */}
          <fieldset className=" rounded p-4 space-y-3 bg-white shadow-lg">
            <legend className="font-semibold text-lg mb-2">
              Manufacturer Info
            </legend>

            <div>
              <p className="font-medium text-sm text-gray-800">Name:</p>
              <p className="text-sm text-gray-700">
                Label clothing private limited
              </p>
            </div>

            <div>
              <p className="font-medium text-sm text-gray-800">Address:</p>
              <p className="text-sm text-gray-700">
                145, Park road, Erode-638003, TN
              </p>
            </div>
          </fieldset>

          {/* </div> */}

          <button className="bg-gray text-white rounded px-4 py-3 text-md flex items-center gap-1">
            Add Product
          </button>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-xl p-5 shadow">
            <h3 className="font-semibold mb-3">Upload Img</h3>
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

          <fieldset className=" shadow-xl rounded p-4 space-y-3">
            <legend className="font-semibold">Product Details</legend>
            {Object.entries(product.description.product_details).map(
              ([key, val]) => (
                <div key={key}>
                  <label className="block font-medium mb-1">{key}</label>
                  <input
                    type="text"
                    value={val}
                    onChange={(e) =>
                      updateProductDetailsField(key, e.target.value)
                    }
                    className="w-full border border-gray-300 rounded px-3 py-1"
                  />
                </div>
              )
            )}
          </fieldset>

          <fieldset className=" rounded p-4 space-y-3 bg-white shadow-xl">
            <legend className="font-semibold text-lg mb-2">
              Wash Care Instructions
            </legend>
            <ul className="list-disc pl-5 space-y-1 text-sm text-gray-700">
              <li>Hand wash only</li>
              <li>Wash inside out</li>
              <li>Dry in shade</li>
              <li>Low heat iron</li>
            </ul>
          </fieldset>

          {/* Customer Support */}
          <fieldset className=" rounded p-4 space-y-3 bg-white shadow-lg">
            <legend className="font-semibold text-lg mb-2">
              Customer Support
            </legend>

            <div>
              <p className="font-medium text-sm text-gray-800">Company:</p>
              <p className="text-sm text-gray-700">
                Label clothing private limited
              </p>
            </div>

            <div>
              <p className="font-medium text-sm text-gray-800">Address:</p>
              <p className="text-sm text-gray-700">
                145, Park road, Erode-638003, TN
              </p>
            </div>

            <div>
              <p className="font-medium text-sm text-gray-800">Phone:</p>
              <p className="text-sm text-gray-700">+91-9944842672</p>
            </div>

            <div>
              <p className="font-medium text-sm text-gray-800">Email:</p>
              <p className="text-sm text-gray-700">care@hayclothing.in</p>
            </div>
          </fieldset>

          {/* <div className="bg-white rounded-xl p-5 shadow space-y-4">
            <h3 className="font-semibold">Category</h3>
            <input
              type="text"
              placeholder="Product Category"
              value={product.category}
              onChange={(e) => handleChange("category", e.target.value)}
              className="w-full border rounded px-3 py-2 bg-gray-100"
            />
            <button className="bg-green-500 text-white rounded-full px-4 py-2 text-sm">
              Add Category
            </button>
          </div> */}
        </div>
      </div>
    </div>
  );
};

export default AddProduct;
