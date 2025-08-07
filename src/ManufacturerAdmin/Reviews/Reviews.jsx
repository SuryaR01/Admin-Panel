import React, { useEffect, useState } from "react";
import { FaStar } from "react-icons/fa";
import { TiTickOutline, TiTick } from "react-icons/ti";

const sampleReviews = [
  {
    id: 1,
    title: "Denim Jacket",
    category: "Outerwear",
    date: "Oct 20, 2035",
    rating: 5,
    reviews: 120,
    rate: 4.9,
    user: "Alice Johnson",
    desc: "Stylish and comfortable. The fabric feels premium and fits perfectly!",
    image: "/Images/1.jpg",
  },
  {
    id: 2,
    title: "Graphic T-Shirt",
    category: "T-Shirts",
    date: "Sep 21, 2035",
    rating: 4,
    reviews: 98,
    rate: 4.6,
    user: "Bob Smith",
    desc: "Good print quality and nice fit. Slightly thin material but overall satisfied.",
    image: "/Images/2.jpg",
  },
];

const Review = () => {
  const [reviews, setReviews] = useState([]);
  const [checkedIds, setCheckedIds] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [newReview, setNewReview] = useState({
    title: "",
    category: "",
    user: "",
    rating: 0,
    reviews: 0,
    rate: 0,
    desc: "",
    image: "",
  });

  useEffect(() => {
    setReviews(sampleReviews);
  }, []);

  const handleAddReview = () => {
    const currentDate = new Date().toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });

    if (editMode) {
      setReviews((prev) =>
        prev.map((rev) =>
          rev.id === editingId ? { ...newReview, date: currentDate, id: editingId } : rev
        )
      );
      setEditMode(false);
      setEditingId(null);
    } else {
      const existingIndex = reviews.findIndex(
        (rev) => rev.title.trim().toLowerCase() === newReview.title.trim().toLowerCase()
      );

      if (existingIndex !== -1) {
        const updatedReviews = [...reviews];
        const existing = updatedReviews[existingIndex];

        const newCount = existing.reviews + 1;
        const newRate = ((existing.rate * existing.reviews + newReview.rating) / newCount).toFixed(1);

        updatedReviews[existingIndex] = {
          ...existing,
          reviews: newCount,
          rate: parseFloat(newRate),
          date: currentDate,
        };

        setReviews(updatedReviews);
      } else {
        const newEntry = {
          ...newReview,
          id: Date.now(),
          date: currentDate,
          reviews: 1,
          rate: parseFloat(newReview.rating),
        };
        setReviews([newEntry, ...reviews]);
      }
    }

    setNewReview({
      title: "",
      category: "",
      user: "",
      rating: 0,
      reviews: 0,
      rate: 0,
      desc: "",
      image: "",
    });
    setShowModal(false);
  };

  const handleEdit = (review) => {
    setNewReview(review);
    setEditMode(true);
    setEditingId(review.id);
    setShowModal(true);
  };

  const handleDelete = (id) => {
    const confirm = window.confirm("Are you sure you want to delete this review?");
    if (confirm) {
      setReviews((prev) => prev.filter((r) => r.id !== id));
      setCheckedIds((prev) => prev.filter((cid) => cid !== id));
    }
  };

  return (
    <div className="min-h-screen py-10  md:p-6 lg:p-0">
      <div className="max-w-7xl mx-auto bg-white  p-5">
        <div className="flex flex-wrap gap-3 justify-between items-center mb-6">
          <div className="flex gap-3 flex-wrap">
            <select className="px-4 py-2  border border-gray rounded-lg text-sm">
              <option>⭐ All Ratings</option>
              <option>5 stars</option>
              <option>4 stars & up</option>
            </select>
            <select className="px-4 py-2 border rounded-lg text-sm">
              <option>All Categories</option>
              <option>T-Shirts</option>
              <option>Outerwear</option>
              <option>Bottoms</option>
            </select>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="px-4 py-2 border rounded-lg text-sm transition-all bg-gray text-white font-bold  hover:text-white"
          >
            Add Review
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
  {reviews.map((item) => (
    <div key={item.id} className="flex flex-col md:flex-row gap-4 shadow p-4 rounded-lg bg-white">
      <img
        src={item.image}
        alt={item.title}
        className="w-24 h-24 object-cover rounded-md"
      />
      <div className="flex-1">
        <div className="flex justify-between flex-wrap">
          <div>
            <h3 className="text-lg font-semibold">{item.title}</h3>
            <p className="text-sm text-gray-500">{item.category}</p>
          </div>
          <div className="flex items-center gap-1 text-yellow-500 text-sm">
            {[...Array(5)].map((_, i) => (
              <FaStar
                key={i}
                className={i < Math.round(item.rating) ? "text-yellow-500" : "text-gray-300"}
              />
            ))}
            <span className="text-black ml-1">{item.rating}/5</span>
            <span className="text-gray-400 text-xs ml-2">{item.date}</span>
          </div>
        </div>
        <p className="mt-2 text-gray-600 text-sm">{item.desc}</p>
        <div className="flex justify-between text-sm mt-2">
          <div className="text-gray-500">
            <span className="font-medium">{item.reviews}</span> Reviews ·{" "}
            <span>{item.rate}</span> Avg. Rating
          </div>
          <div className="flex gap-2 items-center">
            <span className="font-semibold">{item.user}</span>
            <button
              onClick={() => handleEdit(item)}
              className="text-blue-500 text-xs font-semibold"
            >
              Edit
            </button>
            <button
              onClick={() => handleDelete(item.id)}
              className="text-red-500 text-xs font-semibold"
            >
              Delete
            </button>
          </div>
          <span
            onClick={() =>
              setCheckedIds((prev) =>
                prev.includes(item.id)
                  ? prev.filter((id) => id !== item.id)
                  : [...prev, item.id]
              )
            }
            className="cursor-pointer inline-flex items-center p-2"
          >
            {checkedIds.includes(item.id) ? (
              <TiTick size={25} className="text-green-600" />
            ) : (
              <TiTickOutline size={25} className="text-red-500" />
            )}
          </span>
        </div>
      </div>
    </div>
  ))}
</div>

        {/* Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 flex items-center justify-center px-4">
            <div className="bg-white w-full max-w-xl rounded-xl shadow-lg p-6 space-y-5">
              <h2 className="text-xl font-bold text-gray-800">
                {editMode ? "Edit Review" : "Add New Clothing Review"}
              </h2>

              {/* 1. Clothing Info */}
              <div className="space-y-3  pb-4">
                <h3 className="text-sm font-semibold text-gray-600">Clothing Info</h3>
                <input
                  type="text"
                  placeholder="Clothing Title"
                  value={newReview.title}
                  onChange={(e) => setNewReview({ ...newReview, title: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
                <input
                  type="text"
                  placeholder="Category (e.g. T-Shirts, Outerwear)"
                  value={newReview.category}
                  onChange={(e) => setNewReview({ ...newReview, category: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
                <div>
                  <label className="block text-sm font-medium mb-1">Upload Image</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onloadend = () => {
                          setNewReview({ ...newReview, image: reader.result });
                        };
                        reader.readAsDataURL(file);
                      }
                    }}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                  {newReview.image && (
                    <img
                      src={newReview.image}
                      alt="Preview"
                      className="mt-3 w-28 h-28 object-cover rounded"
                    />
                  )}
                </div>
              </div>

              {/* 2. Reviewer Info */}
              <div className="space-y-3  pb-0">
                <h3 className="text-sm font-semibold text-gray-600">Reviewer Info</h3>
                <input
                  type="text"
                  placeholder="Reviewer Name"
                  value={newReview.user}
                  onChange={(e) => setNewReview({ ...newReview, user: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              {/* 3. Review Details */}
              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-gray-600">Review Details</h3>
                <input
                  type="number"
                  min="1"
                  max="5"
                  placeholder="Rating (1 to 5)"
                  value={newReview.rating}
                  onChange={(e) => setNewReview({ ...newReview, rating: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
                <textarea
                  rows="3"
                  placeholder="Review Description"
                  value={newReview.desc}
                  onChange={(e) => setNewReview({ ...newReview, desc: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <button
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 border rounded text-gray-700"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddReview}
                  className="px-4 py-2 bg-gray text-white rounded"
                >
                  {editMode ? "Update" : "Add"}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Review;

