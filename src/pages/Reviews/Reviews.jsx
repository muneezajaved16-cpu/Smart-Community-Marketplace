import DashboardLayout from "../layouts/DashboardLayout";

const Reviews = () => {
  const reviews = [
    {
      id: 1,
      user: "Ali",
      rating: 5,
      comment: "Excellent Product",
    },
    {
      id: 2,
      user: "Sara",
      rating: 4,
      comment: "Very Good Service",
    },
    {
      id: 3,
      user: "Ahmed",
      rating: 5,
      comment: "Highly Recommended",
    },
  ];

  return (
    <DashboardLayout>
      <div className="container mt-4">

        <h2>Reviews</h2>

        {reviews.map((review) => (
          <div className="card p-3 mb-3" key={review.id}>
            <h5>{review.user}</h5>
            <p>⭐ {review.rating}/5</p>
            <p>{review.comment}</p>
          </div>
        ))}

      </div>
    </DashboardLayout>
  );
};

export default Reviews;