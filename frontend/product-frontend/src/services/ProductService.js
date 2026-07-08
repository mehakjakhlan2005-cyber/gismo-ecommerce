import axios from "axios";

const BASE_URL = "http://localhost:8081/products";

export const getAllProducts = () => {
    return axios.get(BASE_URL);
};

export const getProductById = (id) => {
    return axios.get(`${BASE_URL}/${id}`);
};

export const addProduct = (product) => {
    return axios.post(BASE_URL, product);
};

export const updateProduct = (id, product) => {
    return axios.put(`${BASE_URL}/${id}`, product);
};

export const deleteProduct = (id) => {
    return axios.delete(`${BASE_URL}/${id}`);
};

export const searchProducts = (keyword) => {
    return axios.get(`${BASE_URL}/search?keyword=${keyword}`);
};

export const getProductsByCategory = (category) => {
    return axios.get(`${BASE_URL}/category/${category}`);
};