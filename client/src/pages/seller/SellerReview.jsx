
import { useState } from "react";
import SellerLayout from "../../components/seller/SellerLayout";

const initialReviews = [
  {
    id: 1,
    customer: "Sita Karki",
    product: "Cotton Kurta Set",
    rating: 5,
    comment: "Beautiful design and excellent fabric quality. Very comfortable!",
    date: "14 Dec 2026",
  },
  {
    id: 2,
    customer: "Anil Shrestha",
    product: "Wool Blend Coat",
    rating: 4,
    comment: "Good quality and nice fitting. Delivery was also smooth.",
    date: "13 Dec 2026",
  },
  {
    id: 3,
    customer: "Maya Gurung",
    product: "Linen Top",
    rating: 3,
    comment: "The product is good, but the size was slightly different.",
    date: "12 Dec 2026",
  },
  {
    id: 4,
    customer: "Ramesh Thapa",
    product: "Denim Jeans",
    rating: 5,
    comment: "Excellent product. I really like the quality.",
    date: "11 Dec 2026",
  },
  {
    id: 5,
    customer: "Nisha Adhikari",
    product: "Printed T-Shirt",
    rating: 2,
    comment: "The colour was different from what I expected.",
    date: "10 Dec 2026",
  },
];

function SellerReviews({ onNavigate, onBack, onLogout }) {
  const [reviews] = useState(initialReviews);
  const [filter, setFilter] = useState("All");

  const averageRating =
    reviews.reduce((total, review) => total + review.rating, 0) /
    reviews.length;

  const filteredReviews = reviews.filter(
    (review) =>
      filter === "All" || review.rating === Number(filter)
  );

  function renderStars(rating) {
    return (
      <span className="text-lg tracking-wide text-yellow-500">
        {"★".repeat(rating)}
        <span className="text-gray-300">
          {"★".repeat(5 - rating)}
        </span>
      </span>
    );
  }

  return (
    <SellerLayout activeItem="Reviews" onNavigate={onNavigate} onBack={onBack} onLogout={onLogout}>
      {/* Page Heading */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#783c70]">
          Customer Reviews
        </h1>

        <p className="mt-2 text-gray-500">
          View customer ratings and feedback about your products.
        </p>
      </div>

      {/* Review Statistics */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-lg border bg-white p-5">
          <p className="text-sm text-gray-500">Average Rating</p>

          <div className="mt-2 flex items-center gap-3">
            <h2 className="text-3xl font-bold">
              {averageRating.toFixed(1)}
            </h2>

            {renderStars(Math.round(averageRating))}
          </div>
        </div>

        <div className="rounded-lg border bg-white p-5">
          <p className="text-sm text-gray-500">Total Reviews</p>

          <h2 className="mt-2 text-3xl font-bold">
            {reviews.length}
          </h2>
        </div>
      </div>

      {/* Rating Filter */}
      <div className="mb-6">
        <select
          aria-label="Filter reviews by rating"
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
          className="rounded-md border px-4 py-3 outline-none focus:border-purple-700"
        >
          <option value="All">All Reviews</option>
          <option value="5">5 Star</option>
          <option value="4">4 Star</option>
          <option value="3">3 Star</option>
          <option value="2">2 Star</option>
          <option value="1">1 Star</option>
        </select>
      </div>

      {/* Reviews List */}
      <div className="space-y-4">
        {filteredReviews.map((review) => (
          <div
            key={review.id}
            className="rounded-lg border border-gray-200 bg-white p-5"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="font-semibold text-gray-800">
                  {review.customer}
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  Product: {review.product}
                </p>
              </div>

              <p className="text-sm text-gray-400">
                {review.date}
              </p>
            </div>

            <div className="mt-3">
              {renderStars(review.rating)}
            </div>

            <p className="mt-3 text-sm leading-6 text-gray-600">
              {review.comment}
            </p>
          </div>
        ))}

        {filteredReviews.length === 0 && (
          <div className="rounded-lg border bg-white p-8 text-center text-gray-500">
            No reviews found.
          </div>
        )}
      </div>
    </SellerLayout>
  );
}

export default SellerReviews;
