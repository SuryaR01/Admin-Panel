import React, { useState, useEffect, useRef } from "react";
import { collection, getDocs, addDoc, updateDoc, doc, serverTimestamp } from "firebase/firestore";
import { db } from "../../firebase";
import { useNavigate } from "react-router-dom";

const Billing = () => {
  const [products, setProducts] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [color, setColor] = useState("");
  const [size, setSize] = useState("");
  const [category, setCategory] = useState("");
  const [cart, setCart] = useState([]);

  const [availableColors, setAvailableColors] = useState([]);
  const [availableSizes, setAvailableSizes] = useState([]);
  const [derivedCategory, setDerivedCategory] = useState("");
  const [availableQty, setAvailableQty] = useState(0);

  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [gstNumber, setGstNumber] = useState("");
  const [address, setAddress] = useState("");
  const [shopCustomerType, setShopCustomerType] = useState("");

  const [orderSaved, setOrderSaved] = useState(false);

  const invoiceRef = useRef();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      const snapshot = await getDocs(collection(db, "products"));
      const productList = snapshot.docs.map((doc) => ({
        ...doc.data(),
        id: doc.id,
      }));
      setProducts(productList);
    };
    fetchProducts();
  }, []);

  const handleProductSelect = (id) => {
    setSelectedId(id);
    const product = products.find((p) => p.productId === id);
    if (!product) return;

    setCategory(product.category || "");
    setDerivedCategory(product.category || "");

    const variantKeys = Object.keys(product.stockByVariant || {});
    const colors = Array.from(new Set(variantKeys.map((key) => key.split("-")[0])));
    const sizes = Array.from(new Set(variantKeys.map((key) => key.split("-")[1])));

    setAvailableColors(colors);
    setAvailableSizes(sizes);
    setColor(colors.length === 1 ? colors[0] : "");
    setSize(sizes.length === 1 ? sizes[0] : "");
    setAvailableQty(0);
  };

  useEffect(() => {
    if (!selectedId || !color || !size) {
      setAvailableQty(0);
      return;
    }

    const product = products.find((p) => p.productId === selectedId);
    if (!product || !product.stockByVariant) return;

    const key = `${color}-${size}`;
    const qty = product.stockByVariant[key] || 0;
    setAvailableQty(qty);
  }, [selectedId, color, size, products]);

  const handleAddToCart = () => {
    if (!selectedId || quantity < 1 || !color || !size || !category) return;

    const product = products.find((p) => p.productId === selectedId);
    if (!product || !product.stockByVariant) return;

    const key = `${color}-${size}`;
    const available = product.stockByVariant[key] || 0;

    if (available < quantity) {
      alert("Selected variant is out of stock or insufficient quantity.");
      return;
    }

    const existing = cart.find(
      (item) =>
        item.productId === selectedId &&
        item.color === color &&
        item.size === size &&
        item.category === category
    );
    if (existing) {
      alert("This product variant is already in the cart.");
      return;
    }

    const cartItem = {
      ...product,
      quantity,
      color,
      size,
      category,
      price: product.salePrice,
      image: product.images?.[0] || "", 
      uid: `${selectedId}-${color}-${size}-${Date.now()}`,
    };

    setCart((prev) => [...prev, cartItem]);

    // Reset
    setSelectedId("");
    setQuantity(1);
    setColor("");
    setSize("");
    setCategory("");
    setAvailableColors([]);
    setAvailableSizes([]);
    setDerivedCategory("");
    setAvailableQty(0);
  };

  const handleRemove = (uid) => {
    setCart((prev) => prev.filter((item) => item.uid !== uid));
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const gst = subtotal * 0.05;
  const total = subtotal + gst;

  const handlePrintAndSave = async () => {
  if (!customerName || !customerPhone || !shopCustomerType || cart.length === 0) {
    alert("Fill in all customer details, select customer type, and add products to cart.");
    return;
  }

  const minimalCart = cart.map((item) => ({
    productId: item.productId,
    name: item.name,
    color: item.color,
    size: item.size,
    quantity: item.quantity,
    price: item.price,
    image: item.image || "", // ✅ Add image field
  }));

  try {
    const orderSnapshot = await getDocs(collection(db, "orders"));
    const orderCount = orderSnapshot.size + 1;
    const orderID = `ORD${String(orderCount).padStart(4, "0")}`;

    for (let item of cart) {
      const productRef = doc(db, "products", item.id);
      const product = products.find((p) => p.id === item.id);
      if (!product || !product.stockByVariant) continue;

      const key = `${item.color}-${item.size}`;
      const currentQty = product.stockByVariant[key] || 0;

      const updatedStockByVariant = {
        ...product.stockByVariant,
        [key]: currentQty - item.quantity,
      };

      const totalStock = Object.values(updatedStockByVariant).reduce((sum, q) => sum + q, 0);

      await updateDoc(productRef, {
        stockByVariant: updatedStockByVariant,
        stock: totalStock,
      });
    }

    await addDoc(collection(db, "orders"), {
      orderID,
      customerName,
      customerPhone,
      gstNumber,
      address,
      shopCustomerType,
      items: minimalCart, 
      subtotal,
      gst,
      total,
      status: "Delivered",
      createdAt: serverTimestamp(),
    });

  

      const printContent = invoiceRef.current?.innerHTML || "";
      const printWindow = window.open("", "_blank", "width=800,height=600");
      if (printWindow) {
        printWindow.document.open();
        printWindow.document.write(
          `<!DOCTYPE html><html><head><title>Invoice</title></head><body>${printContent}</body></html>`
        );
        printWindow.document.close();
        printWindow.focus();
        setTimeout(() => {
          printWindow.print();
          printWindow.close();
        }, 500);
      }

      setCustomerName("");
      setCustomerPhone("");
      setGstNumber("");
      setAddress("");
      setShopCustomerType("");
      setCart([]);
      setOrderSaved(true);
    } catch (err) {
      console.error("Failed to save invoice:", err);
      alert("Error saving invoice.");
    }
  };

  useEffect(() => {
    if (orderSaved) {
      const timeout = setTimeout(() => navigate("/"), 1500);
      return () => clearTimeout(timeout);
    }
  }, [orderSaved, navigate]);

  return (
    <div className="p-0 max-w-7xl py-10 mx-auto min-h-screen">
   

      {/* Customer Info */}
      <div className="bg-white p-6 rounded shadow space-y-4 mb-8">
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">Customer Name</label>
      <input
        value={customerName}
        onChange={(e) => setCustomerName(e.target.value)}
        placeholder="Customer Name"
        className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
      />
    </div>
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
      <input
        value={customerPhone}
        onChange={(e) => setCustomerPhone(e.target.value)}
        placeholder="Phone"
        className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
      />
    </div>
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">GST Number</label>
      <input
        value={gstNumber}
        onChange={(e) => setGstNumber(e.target.value)}
        placeholder="GST Number"
        className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
      />
    </div>
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
      <textarea
        value={address}
        onChange={(e) => setAddress(e.target.value)}
        placeholder="Address"
        className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
      />
    </div>
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">Customer Type</label>
      <select
        value={shopCustomerType}
        onChange={(e) => setShopCustomerType(e.target.value)}
        className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
      >
        <option value="">Select Type</option>
        <option value="ShopCustomer">ShopCustomer</option>
      </select>
    </div>
  </div>

  {/* Product Selection */}
  <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mt-6">
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">Select Product</label>
      <select
        value={selectedId}
        onChange={(e) => handleProductSelect(e.target.value)}
        className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
      >
        <option value="">Select Product</option>
        {products.map((p) => (
          <option key={p.id} value={p.productId}>
            {p.name} - ₹{p.salePrice}
          </option>
        ))}
      </select>
    </div>
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
      <input
        value={derivedCategory}
        disabled
        className="bg-gray-100 w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
      />
    </div>
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">Color</label>
      <select
        value={color}
        onChange={(e) => setColor(e.target.value)}
        className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        disabled={availableColors.length === 0}
      >
        <option value="">Select Color</option>
        {availableColors.map((c) => (
          <option key={c}>{c}</option>
        ))}
      </select>
    </div>
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">Size</label>
      <select
        value={size}
        onChange={(e) => setSize(e.target.value)}
        className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        disabled={availableSizes.length === 0}
      >
        <option value="">Select Size</option>
        {availableSizes.map((s) => (
          <option key={s}>{s}</option>
        ))}
      </select>
    </div>
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">Quantity</label>
      <input
        type="number"
        value={quantity}
        min="1"
        onChange={(e) => setQuantity(Number(e.target.value))}
        className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
      />
    </div>
  </div>

  {color && size && (
    <p className="text-sm text-gray-600 mt-2">
      Available Qty: <strong>{availableQty}</strong>
    </p>
  )}

  <div className="flex justify-end mt-4">
    <button
      onClick={handleAddToCart}
      className="bg-gray cursor-pointer text-white py-2 px-4 rounded "
    >
      Add to Cart
    </button>
  </div>
</div>


      {/* Cart Table with Image */}
      {cart.length > 0 && !orderSaved && (
        <div ref={invoiceRef} className="bg-white p-6 rounded shadow overflow-x-auto">
          <table className="min-w-full text-sm text-left">
            <thead className="bg-gray-800 text-white">
              <tr>
                <th className="p-2">Image</th>
                <th className="p-2">Product</th>
                <th className="p-2">Category</th>
                <th className="p-2">Color</th>
                <th className="p-2">Size</th>
                <th className="p-2 text-center">Qty</th>
                <th className="p-2 text-right">Price</th>
                <th className="p-2 text-right">Total</th>
                <th className="p-2 text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {cart.map((item) => (
                <tr key={item.uid} className="border-t">
                  <td className="p-2">
                    <img src={item.image} alt={item.name} className="w-12 h-12 object-cover rounded border" />
                  </td>
                  <td className="p-2">{item.name}</td>
                  <td className="p-2">{item.category}</td>
                  <td className="p-2">{item.color}</td>
                  <td className="p-2">{item.size}</td>
                  <td className="p-2 text-center">{item.quantity}</td>
                  <td className="p-2 text-right">₹{item.price}</td>
                  <td className="p-2 text-right">₹{(item.price * item.quantity).toFixed(2)}</td>
                  <td className="p-2 text-right">
                    <button onClick={() => handleRemove(item.uid)} className="text-red-600 hover:underline">Remove</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="text-right mt-4 space-y-1">
            <div>Subtotal: ₹{subtotal.toFixed(2)}</div>
            <div>GST (5%): ₹{gst.toFixed(2)}</div>
            <div className="text-lg font-semibold">Total: ₹{total.toFixed(2)}</div>
            <button onClick={handlePrintAndSave} className="bg-gray  text-white px-6 py-2 rounded mt-2">Save & Print Invoice</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Billing;


