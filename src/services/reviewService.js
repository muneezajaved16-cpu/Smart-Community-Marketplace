import api from "./api";

export const getReviews = () => {
  return api.get("/reviews");
};

export const addReview = (data) => {
  return api.post("/reviews", data);
};

export const deleteReview = (id) => {
  return api.delete(`/reviews/${id}`);
};