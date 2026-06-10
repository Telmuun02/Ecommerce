const API_URL = import.meta.env.VITE_API_URL || "/api";

const getToken = () => localStorage.getItem("token");

const request = async (path, options = {}) => {
    const headers = {
        "Content-Type": "application/json",
        ...options.headers,
    };

    const token = getToken();
    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(`${API_URL}${path}`, {
        ...options,
        headers,
    });

    return response.json();
};

export const api = {
    register: (data) =>
        request("/user/register", {
            method: "POST",
            body: JSON.stringify(data),
        }),

    login: (data) =>
        request("/user/login", {
            method: "POST",
            body: JSON.stringify(data),
        }),

    getProducts: () => request("/product/list"),

    getProduct: (id) => request(`/product/single/${id}`),

    getCart: () => request("/cart"),

    updateCart: (cart) =>
        request("/cart/update", {
            method: "POST",
            body: JSON.stringify({ cart }),
        }),

    placeOrder: (items) =>
        request("/order/place", {
            method: "POST",
            body: JSON.stringify({ items }),
        }),

    getOrders: () => request("/order/list"),
};
