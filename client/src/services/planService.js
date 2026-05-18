import api from "../api/api";

export async function getPlans() {
  const response = await api.get("/plans");
  return response.data;
}

export async function getPlanById(id) {
  const response = await api.get(`/plans/${id}`);
  return response.data;
}

export async function createPlan(plan) {
  const response = await api.post("/plans", plan);
  return response.data;
}

export async function updatePlan(id, plan) {
  const response = await api.put(`/plans/${id}`, plan);
  return response.data;
}

export async function deletePlan(id) {
  const response = await api.delete(`/plans/${id}`);
  return response.data;
}