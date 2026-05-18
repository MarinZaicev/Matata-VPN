const planService = require("../services/planService");

function getAllPlans(req, res) {
  res.json(planService.getAllPlans());
}

function getPlanById(req, res) {
  try {
    const plan = planService.getPlanById(req.params.id);
    res.json(plan);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
}

function createPlan(req, res) {
  try {
    const { name, price, durationDays, speedLimit, devices, description } = req.body;

    if (!name || !price || !durationDays || !speedLimit || !devices || !description) {
      return res.status(400).json({ message: "Все поля обязательны" });
    }

    const plan = planService.createPlan(req.body);
    res.status(201).json(plan);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

function updatePlan(req, res) {
  try {
    const plan = planService.updatePlan(req.params.id, req.body);
    res.json(plan);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
}

function deletePlan(req, res) {
  try {
    const plan = planService.deletePlan(req.params.id);
    res.json(plan);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
}

module.exports = {
  getAllPlans,
  getPlanById,
  createPlan,
  updatePlan,
  deletePlan
};