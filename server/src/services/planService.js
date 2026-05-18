let plans = require("../data/plans");

function getAllPlans() {
  return plans;
}

function getPlanById(id) {
  const plan = plans.find((item) => item.id === Number(id));

  if (!plan) {
    throw new Error("Тариф не найден");
  }

  return plan;
}

function createPlan(data) {
  const newPlan = {
    id: Date.now(),
    name: data.name,
    price: Number(data.price),
    durationDays: Number(data.durationDays),
    speedLimit: data.speedLimit,
    devices: Number(data.devices),
    description: data.description
  };

  plans.push(newPlan);

  return newPlan;
}

function updatePlan(id, data) {
  const index = plans.findIndex((item) => item.id === Number(id));

  if (index === -1) {
    throw new Error("Тариф не найден");
  }

  plans[index] = {
    ...plans[index],
    ...data,
    price: Number(data.price),
    durationDays: Number(data.durationDays),
    devices: Number(data.devices)
  };

  return plans[index];
}

function deletePlan(id) {
  const index = plans.findIndex((item) => item.id === Number(id));

  if (index === -1) {
    throw new Error("Тариф не найден");
  }

  const deletedPlan = plans[index];
  plans.splice(index, 1);

  return deletedPlan;
}

module.exports = {
  getAllPlans,
  getPlanById,
  createPlan,
  updatePlan,
  deletePlan
};