import api from "./api";

export const sendMessage = (data) => {
  return api.post("/chat", data);
};

export const getMessages = (chatId) => {
  return api.get(`/chat/${chatId}`);
};