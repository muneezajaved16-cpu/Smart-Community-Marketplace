import api from "./api";

export const addFavorite = (productId) => {
  return api.post("/favorites", { productId });
};

export const getFavorites = () => {
  return api.get("/favorites");
};

export const removeFavorite = (id) => {
  return api.delete(`/favorites/${id}`);
};