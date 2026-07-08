export const validateEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

export const validatePassword = (password) => {
  return password.length >= 6;
};

export const validatePhone = (phone) => {
  return /^[0-9]{11}$/.test(phone);
};

export const validateRequired = (value) => {
  return value.trim() !== "";
};