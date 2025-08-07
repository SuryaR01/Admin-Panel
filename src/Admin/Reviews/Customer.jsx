import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Sample review data
const sampleReviews = [
  {
    title: "Excellent Quality",
    desc: "The fruits were fresh and delicious. Totally worth the price!",
    name: "Ananya Verma",
    date: "2025-08-01",
    stars: 5,
    image: "https://i.pravatar.cc/100?img=1",
  },
  {
    title: "Fast Delivery",
    desc: "Impressed by the same-day delivery and packaging.",
    name: "Rohit Mehra",
    date: "2025-07-28",
    stars: 4,
    image: "https://i.pravatar.cc/100?img=2",
  },
  {
    title: "Value for Money",
    desc: "Great combo offer, good quantity and price.",
    name: "Sneha Kapoor",
    date: "2025-07-25",
    stars: 5,
    image: "https://i.pravatar.cc/100?img=3",
  },
  {
    title: "Could be better",
    desc: "One apple was slightly bruised, but overall nice taste.",
    name: "Amit Singh",
    date: "2025-07-23",
    stars: 3,
    image: "https://i.pravatar.cc/100?img=4",
  },
  {
    title: "Top-notch Service",
    desc: "Customer support was helpful and quick to resolve an issue.",
    name: "Divya Nair",
    date: "2025-07-20",
    stars: 4,
    image: "https://i.pravatar.cc/100?img=5",
  },
];

// Slider settings
const settings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 3,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 2000,
  arrows: false,
  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 2,
      },
    },
    {
      breakpoint: 640,
      settings: {
        slidesToShow: 1,
      },
    },
  ],
};

const CustomerReviews = () => {
  return (
    <div className="py-8 ">
      <div className="max-w-6xl mx-auto px-0 sm:px-2 lg:px-2 overflow-hidden">
       
        {sampleReviews.length === 0 ? (
          <p className="text-gray-500">No reviews available yet.</p>
        ) : (
          <Slider {...settings}>
            {sampleReviews.map((review, idx) => (
              <div key={idx} className="px-2 box-border">
                <div className="bg-white p-4 rounded-2xl shadow hover:shadow-md transition-all h-full min-h-full">
                  <div className="grid grid-cols-2 gap-2">
                    {/* Left Column */}
                    <div>
                      <p className="font-semibold text-orange-500 mb-1">
                        {review.title}
                      </p>
                      <p className="text-sm text-gray-700">{review.desc}</p>
                      <p className="text-xs text-gray-500 mt-2">
                        {review.name} - {review.date}
                      </p>
                      <p className="text-yellow-500 text-lg mt-1">⭐ {review.stars}</p>
                    </div>

                    {/* Right Column */}
                    <div className="flex items-center justify-center">
                      <div className="mb-2 bg-gray-100 rounded-xl">
                        <img
                          className="object-contain rounded-lg w-20 h-20 p-2"
                          src={review.image}
                          alt={review.name || "Customer"}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        )}
      </div>
    </div>
  );
};

export default CustomerReviews;

