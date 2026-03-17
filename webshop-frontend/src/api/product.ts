import api from "./axios";

export const getProducts = async () => {
  const res = await api.get("/product");
  return res.data;
};

export const getProductById = async (id: string) => {
  const res = await api.get(`/product/${id}`);
  return res.data;
};