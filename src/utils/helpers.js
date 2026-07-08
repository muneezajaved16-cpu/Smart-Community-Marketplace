export const formatPrice = (price) => {
  return `Rs. ${Number(price).toLocaleString()}`;
};

export const capitalize = (text) => {
  if (!text) return "";

  return text.charAt(0).toUpperCase() + text.slice(1);
};

export const truncateText = (text, length = 100) => {
  if (!text) return "";

  if (text.length <= length) return text;

  return text.substring(0, length) + "...";
};

export const formatDate = (date) => {
  return new Date(date).toLocaleDateString();
};