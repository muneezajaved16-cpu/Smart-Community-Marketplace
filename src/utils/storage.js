const TOKEN = "token";
const USER = "user";

export const saveToken = (token) => {
  localStorage.setItem(TOKEN, token);
};

export const getToken = () => {
  return localStorage.getItem(TOKEN);
};

export const removeToken = () => {
  localStorage.removeItem(TOKEN);
};

export const saveUser = (user) => {
  localStorage.setItem(USER, JSON.stringify(user));
};

export const getUser = () => {
  const user = localStorage.getItem(USER);

  return user ? JSON.parse(user) : null;
};

export const removeUser = () => {
  localStorage.removeItem(USER);
};

export const logout = () => {
  removeToken();
  removeUser();
};