import api from "../api/api";

export async function getProfile() {
    const response = await api.get("/users/profile");
    return response.data;
}

export async function deposit(amount) {
    const response = await api.post("/users/deposit", { amount });
    return response.data;
}

export async function buyPlan(planId) {
    const response = await api.post("/users/buy-plan", { planId });
    return response.data;
}
