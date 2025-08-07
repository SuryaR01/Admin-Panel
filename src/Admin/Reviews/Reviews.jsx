//  import React, { useEffect, useState } from "react";
// import { FaStar } from "react-icons/fa";
// import { TiTickOutline, TiTick } from "react-icons/ti";
//   import { db } from "../../firebase"; // or your config file
// import { collection, addDoc } from "firebase/firestore";
// import {  getDocs } from "firebase/firestore";
// import { deleteDoc, doc } from "firebase/firestore";
// import { updateDoc } from "firebase/firestore";

// const sampleReviews = [
//   {
//     id: 1,
//     title: "Denim Jacket",
//     category: "Outerwear",
//     date: "Oct 20, 2035",
//     rating: 5,
//     reviews: 120,
//     rate: 4.9,
//     user: "Alice Johnson",
//     desc: "Stylish and comfortable. The fabric feels premium and fits perfectly!",
//     image: "/Images/1.jpg",
//   },
//   {
//     id: 2,
//     title: "Graphic T-Shirt",
//     category: "T-Shirts",
//     date: "Sep 21, 2035",
//     rating: 4,
//     reviews: 98,
//     rate: 4.6,
//     user: "Bob Smith",
//     desc: "Good print quality and nice fit. Slightly thin material but overall satisfied.",
//     image: "/Images/2.jpg",
//   },
// ];

// // ------------------------------------------------------------------------------------
// const Review = () => {
//   const [reviews, setReviews] = useState([]);
//   const [checkedIds, setCheckedIds] = useState([]);
//   const [showModal, setShowModal] = useState(false);
//   const [editMode, setEditMode] = useState(false);
//   const [editingId, setEditingId] = useState(null);
//   const [newReview, setNewReview] = useState({
//     title: "",
//     category: "",
//     user: "",
//     rating: 0,
//     reviews: 0,
//     rate: 0,
//     desc: "",
//     image: "",
//   });
//   // const [reviews, setReviews] = useState([]);

// // const addReviewToFirebase = async () => {
// //   try {
// //     const docRef = await addDoc(collection(db, "Reviews"), newReview);
// //     console.log("Document written with ID: ", docRef.id);
// //   } catch (e) {
// //     console.error("Error adding document: ", e);
// //   }
// // };

//   const fetchReviews = async () => {
//     try {
//       const querySnapshot = await getDocs(collection(db, "Reviews"));
//       const reviewData = querySnapshot.docs.map((doc) => ({
//         id: doc.id,
//         ...doc.data(),
//       }));
//       setReviews(reviewData);
//     } catch (error) {
//       console.error("Error fetching reviews:", error);
//     }
//   };

//   useEffect(() => {
//     fetchReviews();
//   }, []);

//   const handleDelete = async (id) => {
//   try {
//     await deleteDoc(doc(db, "Reviews", id));
//     setReviews((prevReviews) => prevReviews.filter((review) => review.id !== id));
//     console.log("Document deleted with ID:", id);
//   } catch (error) {
//     console.error("Error deleting document:", error);
//   }
// };

// const handleUpdate = async (id, updatedFields) => {
//   try {
//     const reviewRef = doc(db, "Reviews", id);
//     await updateDoc(reviewRef, updatedFields);
//     console.log("Document updated with ID:", id);

//     // Optional: Update local state
//     setReviews((prev) =>
//       prev.map((review) =>
//         review.id === id ? { ...review, ...updatedFields } : review
//       )
//     );
//   } catch (error) {
//     console.error("Error updating document:", error);
//   }
// };

// const addReviewToFirebase = async () => {
//   try {
//     const currentDate = new Date().toLocaleDateString("en-US", {
//       year: "numeric",
//       month: "short",
//       day: "numeric",
//     });

//     const fullReview = {
//       ...newReview,
//       reviews: 1,
//       rate: parseFloat(newReview.rating),
//       date: currentDate,
//     };

//     const docRef = await addDoc(collection(db, "Reviews"), fullReview);
//     console.log("Document written with ID: ", docRef.id);
//   } catch (e) {
//     console.error("Error adding document: ", e);
//   }
// };

//   // --------------------------------------------------------------------------

//   // useEffect(() => {
//   //   setReviews(sampleReviews);
//   // }, []);

//   const handleAddReview = () => {
//     const currentDate = new Date().toLocaleDateString("en-US", {
//       year: "numeric",
//       month: "short",
//       day: "numeric",
//     });

//     if (editMode) {
//       setReviews((prev) =>
//         prev.map((rev) =>
//           rev.id === editingId ? { ...newReview, date: currentDate, id: editingId } : rev
//         )
//       );
//       setEditMode(false);
//       setEditingId(null);
//     } else {
//       const existingIndex = reviews.findIndex(
//         (rev) => rev.title.trim().toLowerCase() === newReview.title.trim().toLowerCase()
//       );

//       if (existingIndex !== -1) {
//         const updatedReviews = [...reviews];
//         const existing = updatedReviews[existingIndex];

//         const newCount = existing.reviews + 1;
//         const newRate = ((existing.rate * existing.reviews + newReview.rating) / newCount).toFixed(1);

//         updatedReviews[existingIndex] = {
//           ...existing,
//           reviews: newCount,
//           rate: parseFloat(newRate),
//           date: currentDate,
//         };

//         setReviews(updatedReviews);
//       } else {
//         const newEntry = {
//           ...newReview,
//           id: Date.now(),
//           date: currentDate,
//           reviews: 1,
//           rate: parseFloat(newReview.rating),
//         };
//         setReviews([newEntry, ...reviews]);
//       }
//     }

//     setNewReview(item);

//     // setNewReview({
//     //   title: "",
//     //   category: "",
//     //   user: "",
//     //   rating: 0,
//     //   reviews: 0,
//     //   rate: 0,
//     //   desc: "",
//     //   image: "",
//     // });
//     // setShowModal(false);
//   };

//   const handleEdit = (review) => {
//     setNewReview(review);
//     setEditMode(true);
//     setEditingId(review.id);
//     setShowModal(true);
//   };

//   // const handleDelete = (id) => {
//   //   const confirm = window.confirm("Are you sure you want to delete this review?");
//   //   if (confirm) {
//   //     setReviews((prev) => prev.filter((r) => r.id !== id));
//   //     setCheckedIds((prev) => prev.filter((cid) => cid !== id));
//   //   }
//   // };

//   return (
//     <div className="min-h-screen py-10  md:p-6 lg:p-0">
//       <div className="max-w-7xl mx-auto bg-white  p-5">
//         <div className="flex flex-wrap gap-3 justify-between items-center mb-6">
//           <div className="flex gap-3 flex-wrap">
//             <select className="px-4 py-2  border border-gray rounded-lg text-sm">
//               <option>⭐ All Ratings</option>
//               <option>5 stars</option>
//               <option>4 stars & up</option>
//             </select>
//             <select className="px-4 py-2 border rounded-lg text-sm">
//               <option>All Categories</option>
//               <option>T-Shirts</option>
//               <option>Outerwear</option>
//               <option>Bottoms</option>
//             </select>
//           </div>
//           <button
//             onClick={() => setShowModal(true)}
//             className="px-4 py-2 border rounded-lg text-sm transition-all bg-gray text-white font-bold  hover:text-white"
//           >
//             Add Review
//           </button>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//   {reviews.map((item) => (
//     <div key={item.id} className="flex flex-col md:flex-row gap-4 shadow p-4 rounded-lg bg-white">
//       <img
//         src={item.image}
//         alt={item.title}
//         className="w-24 h-24 object-cover rounded-md"
//       />
//       <div className="flex-1">
//         <div className="flex justify-between flex-wrap">
//           <div>
//             <h3 className="text-lg font-semibold">{item.title}</h3>
//             <p className="text-sm text-gray-500">{item.category}</p>
//           </div>
//           <div className="flex items-center gap-1 text-yellow-500 text-sm">
//             {[...Array(5)].map((_, i) => (
//               <FaStar
//                 key={i}
//                 className={i < Math.round(item.rating) ? "text-yellow-500" : "text-gray-300"}
//               />
//             ))}
//             <span className="text-black ml-1">{item.rating}/5</span>
//             <span className="text-gray-400 text-xs ml-2">{item.date}</span>
//           </div>
//         </div>
//         <p className="mt-2 text-gray-600 text-sm">{item.desc}</p>
//         <div className="flex justify-between text-sm mt-2">
//           <div className="text-gray-500">
//             <span className="font-medium">{item.reviews}</span> Reviews ·{" "}
//             <span>{item.rate}</span> Avg. Rating
//           </div>
//           <div className="flex gap-2 items-center">
//             <span className="font-semibold">{item.user}</span>
//             <button
//               onClick={() => handleEdit(item)}
//               className="text-blue-500 text-xs font-semibold"
//             >
//               Edit
//             </button>
//             <button
//               onClick={() => handleDelete(item.id)}
//               className="text-red-500 text-xs font-semibold hover:cursor-pointer"
//             >
//               Delete
//             </button>
//           </div>
//           <span
//             onClick={() =>
//               setCheckedIds((prev) =>
//                 prev.includes(item.id)
//                   ? prev.filter((id) => id !== item.id)
//                   : [...prev, item.id]
//               )
//             }
//             className="cursor-pointer inline-flex items-center p-2"
//           >
//             {checkedIds.includes(item.id) ? (
//               <TiTick size={25} className="text-green-600" />
//             ) : (
//               <TiTickOutline size={25} className="text-red-500" />
//             )}
//           </span>
//         </div>
//       </div>
//     </div>
//   ))}
// </div>

//         {/* Modal */}
//         {showModal && (
//   <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 flex items-center justify-center px-4">
//     <div className="bg-white w-full max-w-xl rounded-xl shadow-lg p-6 space-y-5">
//       <h2 className="text-xl font-bold text-gray-800">
//         {editMode ? "Edit Review" : "Add New Clothing Review"}
//       </h2>

//       {/* 1. Clothing Info */}
//       <div className="space-y-3 pb-4">
//         <input
//           type="text"
//           placeholder="Clothing Title"
//           value={newReview.title}
//           onChange={(e) => setNewReview({ ...newReview, title: e.target.value })}
//           className="w-full border rounded-lg px-4 py-2"
//         />
//         <input
//           type="text"
//           placeholder="Category"
//           value={newReview.category}
//           onChange={(e) => setNewReview({ ...newReview, category: e.target.value })}
//           className="w-full border rounded-lg px-4 py-2"
//         />
//         <div>
//           <label className="block text-sm mb-1">Upload Image</label>
//           <input
//             type="file"
//             accept="image/*"
//             onChange={(e) => {
//               const file = e.target.files[0];
//               if (file) {
//                 const reader = new FileReader();
//                 reader.onloadend = () => {
//                   setNewReview({ ...newReview, image: reader.result });
//                 };
//                 reader.readAsDataURL(file);
//               }
//             }}
//             className="w-full border rounded-lg px-4 py-2"
//           />
//           {newReview.image && (
//             <img src={newReview.image} alt="Preview" className="mt-3 w-28 h-28 object-cover rounded" />
//           )}
//         </div>
//       </div>

//       {/* Reviewer Info */}
//       <div className="space-y-3">
//         <input
//           type="text"
//           placeholder="Reviewer Name"
//           value={newReview.user}
//           onChange={(e) => setNewReview({ ...newReview, user: e.target.value })}
//           className="w-full border rounded-lg px-4 py-2"
//         />
//       </div>

//       {/* Review Details */}
//       <div>
//         <input
//           type="number"
//           min="1"
//           max="5"
//           placeholder="Rating (1 to 5)"
//           value={newReview.rating}
//           onChange={(e) => setNewReview({ ...newReview, rating: e.target.value })}
//           className="w-full border rounded-lg px-4 py-2"
//         />
//         <textarea
//           rows="3"
//           placeholder="Review Description"
//           value={newReview.desc}
//           onChange={(e) => setNewReview({ ...newReview, desc: e.target.value })}
//           className="w-full border rounded-lg px-4 py-2"
//         />
//       </div>

//       <div className="flex justify-end gap-3 pt-4">
//         <button
//           onClick={() => {
//             setShowModal(false);
//             setEditMode(false);
//             setNewReview(initialReviewState);
//           }}
//           className="px-4 py-2 border rounded text-gray-700"
//         >
//           Cancel
//         </button>
//         {/* <button
//           onClick={addReviewToFirebase}
//           className="bg-blue-500 text-white px-4 py-2 rounded"
//         >
//           {editMode ? "Update Review" : "Submit Review"}
//         </button> */}
//         <button
//   onClick={async () => {
//     if (editMode) {
//       await handleUpdate(editingId, newReview);
//     } else {
//       await addReviewToFirebase();
//     }

//     setEditMode(false);
//     setEditingId(null);
//     setShowModal(false);
//     setNewReview({
//       title: "",
//       category: "",
//       user: "",
//       rating: 0,
//       reviews: 0,
//       rate: 0,
//       desc: "",
//       image: "",
//     });

//     fetchReviews(); // Refresh the list
//   }}
//   className="bg-blue-500 text-white px-4 py-2 rounded"
// >
//   {editMode ? "Update Review" : "Submit Review"}
// </button>

//       </div>
//     </div>
//   </div>
// )}

//       </div>

//        {/* <div>
//       <h2 className="text-xl font-bold mb-4">All Reviews</h2>
//       {reviews.map((review) => (
//         <div key={review.id} className="border p-4 mb-3 rounded shadow">
//           <h3 className="text-lg font-semibold">{review.title}</h3>
//           <p><strong>Category:</strong> {review.category}</p>
//           <p><strong>User:</strong> {review.user}</p>
//           <p><strong>Rating:</strong> {review.rating}</p>
//           <p><strong>Description:</strong> {review.desc}</p>
//           {review.image && <img src={review.image} alt={review.title} className="w-32 mt-2" />}
//         </div>
//       ))}
//     </div> */}
//     </div>
//   );
// };

// export default Review;

import React, { useState, useEffect } from "react";
import { db } from "../../firebase";
import {
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  updateDoc,
  doc,
} from "firebase/firestore";
import { TiTickOutline, TiTick } from "react-icons/ti";
import { FaEdit } from "react-icons/fa";
import { RiDeleteBin6Line } from "react-icons/ri";

const Reviews = () => {
  const [reviews, setReviews] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [newReview, setNewReview] = useState({
    title: "",
    category: "",
    image: "",
    user: "",
    rating: "",
    desc: "",
  });
  const [editReviewId, setEditReviewId] = useState(null);
  const [checkedIds, setCheckedIds] = useState([]);

  const reviewsCollection = collection(db, "reviews");

  const fetchReviews = async () => {
    try {
      const querySnapshot = await getDocs(reviewsCollection);
      const data = querySnapshot.docs.map((doc) => ({
        ...doc.data(),
        id: doc.id,
      }));
      setReviews(data);
    } catch (error) {
      console.error("Error fetching reviews:", error);
    }
  };

  const addReviewToFirebase = async () => {
    try {
      if (editMode) {
        await updateDoc(doc(db, "reviews", newReview.id), newReview);
        setEditMode(false);
      } else {
        await addDoc(reviewsCollection, newReview);
      }
      setShowModal(false);
      setNewReview({
        title: "",
        category: "",
        image: "",
        user: "",
        rating: "",
        desc: "",
      });
      fetchReviews();
    } catch (error) {
      console.error("Error adding/updating review:", error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteDoc(doc(db, "reviews", id));
      fetchReviews();
    } catch (error) {
      console.error("Error deleting review:", error);
    }
  };

  const handleUpdate = async (id, updatedFields) => {
    try {
      const reviewDoc = doc(db, "reviews", id);
      await updateDoc(reviewDoc, updatedFields);
      fetchReviews();
    } catch (error) {
      console.error("Error updating review:", error);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  return (
    <div className="p-4 max-w-4xl mx-auto">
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
          onClick={() => {
            setEditMode(false);
            setNewReview({
              title: "",
              category: "",
              image: "",
              user: "",
              rating: "",
              desc: "",
            });
            setShowModal(true);
          }}
          className="bg-gray text-white px-4 py-2 rounded"
        >
          Add Review
        </button>
      </div>

      {reviews.map((review) => (
        <div
          key={review.id}
          className="flex items-start gap-4 bg-white border rounded-lg p-4 shadow mb-4"
        >
          {/* Image */}
          {review.image && (
            <img
              src={review.image}
              alt={review.title}
              className="w-28 h-28 object-cover rounded-md"
            />
          )}

          {/* Content */}
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold">{review.title}</h3>
              {/* Rating */}
              <div className="flex items-center mt-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg
                    key={star}
                    className={`w-5 h-5 ${
                      star <= review.rating
                        ? "text-yellow-400"
                        : "text-gray-300"
                    }`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.951a1 1 0 00.95.69h4.16c.969 0 1.371 1.24.588 1.81l-3.37 2.45a1 1 0 00-.364 1.118l1.287 3.951c.3.922-.755 1.688-1.538 1.118l-3.37-2.45a1 1 0 00-1.175 0l-3.37 2.45c-.783.57-1.838-.196-1.538-1.118l1.287-3.951a1 1 0 00-.364-1.118L2.075 9.378c-.783-.57-.38-1.81.588-1.81h4.16a1 1 0 00.95-.69l1.286-3.951z" />
                  </svg>
                ))}
                <span className="ml-2 text-sm font-medium text-gray-700">
                  {review.rating}/5{" "}
                </span>
                <p className="text-sm text-gray-500 ml-5">
                  {new Date().toLocaleDateString()}
                </p>
              </div>
            </div>

            <p className="text-gray-600">{review.category}</p>
            <p className="text-sm text-gray-500 mt-1">{review.desc}</p>

            {/* Reviewer + Actions */}
            <div className="flex justify-between items-center mt-0 text-sm">
              <span className="text-gray-700 font-medium">{review.user}</span>
              <div className="flex gap-2">
                <button
                  onClick={() => handleDelete(review.id)}
                  className="text-gray-500 hover:text-red-500 hover:underline hover:cursor-pointer border rounded-2xl w-8 h-8 flex justify-center items-center"
                >
                  <RiDeleteBin6Line size={20} />
                </button>
                <button
                  onClick={() =>
                    setEditReviewId(
                      editReviewId === review.id ? null : review.id
                    )
                  }
                  className="text-gray-500 hover:text-blue-500 hover:underline hover:cursor-pointer border rounded-2xl w-8 h-8 flex justify-center items-center"
                >
                  <FaEdit />
                </button>

                <span
                  onClick={() =>
                    setCheckedIds((prev) =>
                      prev.includes(review.id)
                        ? prev.filter((id) => id !== review.id)
                        : [...prev, review.id]
                    )
                  }
                  className="cursor-pointer inline-flex items-center p-2 -mt-2"
                >
                  {checkedIds.includes(review.id) ? (
                    <TiTick
                      size={29}
                      className="text-green-600 border rounded-2xl w-8 h-8 justify-center border-green-600"
                    />
                  ) : (
                    <TiTickOutline
                      size={29}
                      className="text-red-500 border rounded-2xl w-8 h-8 justify-center border-red-500"
                    />
                  )}
                </span>
              </div>
            </div>

            {/* Conditional Edit Fields */}
            {editReviewId === review.id && (
              <div className="flex flex-wrap gap-2 mt-4">
                <input
                  type="text"
                  placeholder="New Title"
                  defaultValue={review.title}
                  onChange={(e) => (review.newTitle = e.target.value)}
                  className="border p-1 rounded text-sm"
                />
                <input
                  type="text"
                  placeholder="Category"
                  defaultValue={review.category}
                  onChange={(e) => (review.newcategory = e.target.value)}
                  className="border p-1 rounded text-sm"
                />
                <input
                  type="text"
                  placeholder="Reviewer Name"
                  defaultValue={review.user}
                  onChange={(e) => (review.newuser = e.target.value)}
                  className="border p-1 rounded text-sm"
                />
                <input
                  type="number"
                  placeholder="Rating"
                  defaultValue={review.rating}
                  onChange={(e) => (review.newRating = e.target.value)}
                  className="border p-1 rounded text-sm"
                />
                <input
                  type="text"
                  placeholder="Description"
                  defaultValue={review.desc}
                  onChange={(e) => (review.newdesc = e.target.value)}
                  className="border p-1 rounded text-sm"
                />

                <button
                  onClick={() => {
                    handleUpdate(review.id, {
                      title: review.newTitle || review.title,
                      user: review.newuser || review.user,
                      category: review.newcategory || review.category,
                      desc: review.newdesc || review.desc,
                      image: review.newimage || review.image,
                      rating: Number(review.newRating || review.rating),
                    });
                    setEditReviewId(null);
                  }}
                  className="bg-yellow-500 text-white px-3 py-1 rounded"
                >
                  Update
                </button>
              </div>
            )}
          </div>
        </div>
      ))}

      {showModal && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 flex items-center justify-center px-4">
          <div className="bg-white w-full max-w-xl rounded-xl shadow-lg p-6 space-y-5">
            <h2 className="text-xl font-bold text-gray-800">
              {editMode ? "Edit Review" : "Add New Clothing Review"}
            </h2>

            {/* Clothing Info */}
            <div className="space-y-3 pb-4">
              <h3 className="text-sm font-semibold text-gray-600">
                Clothing Info
              </h3>
              <input
                type="text"
                placeholder="Clothing Title"
                value={newReview.title}
                onChange={(e) =>
                  setNewReview({ ...newReview, title: e.target.value })
                }
                className="w-full border rounded-lg px-4 py-2"
              />
              <input
                type="text"
                placeholder="Category"
                value={newReview.category}
                onChange={(e) =>
                  setNewReview({ ...newReview, category: e.target.value })
                }
                className="w-full border rounded-lg px-4 py-2"
              />
              <div>
                <label className="block text-sm mb-1">Upload Image</label>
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
                  className="w-full border rounded-lg px-4 py-2"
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

            {/* Reviewer Info */}
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-gray-600">
                Reviewer Info
              </h3>
              <input
                type="text"
                placeholder="Reviewer Name"
                value={newReview.user}
                onChange={(e) =>
                  setNewReview({ ...newReview, user: e.target.value })
                }
                className="w-full border rounded-lg px-4 py-2"
              />
            </div>

            {/* Review Details */}
            <div>
              <h3 className="text-sm font-semibold text-gray-600">
                Review Details
              </h3>
              <input
                type="number"
                min="1"
                max="5"
                placeholder="Rating (1 to 5)"
                value={newReview.rating}
                onChange={(e) =>
                  setNewReview({ ...newReview, rating: e.target.value })
                }
                className="w-full border rounded-lg px-4 py-2"
              />
              <textarea
                rows="3"
                placeholder="Review Description"
                value={newReview.desc}
                onChange={(e) =>
                  setNewReview({ ...newReview, desc: e.target.value })
                }
                className="w-full border rounded-lg px-4 py-2"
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
                onClick={addReviewToFirebase}
                className="bg-blue-500 text-white px-4 py-2 rounded"
              >
                Submit Review
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Reviews;
