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
    category: [], // multi-select
    subcategory: {}, // object: { TopWear: [], BottomWear: [], ... }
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
  onChange={(e) => updateProductDetailsField("material", e.target.value)}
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