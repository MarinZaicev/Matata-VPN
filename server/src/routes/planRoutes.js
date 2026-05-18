const express = require("express");
const planController = require("../controllers/planController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const router = express.Router();

router.get("/", planController.getAllPlans);
router.get("/:id", planController.getPlanById);

router.post(
  "/",
  authMiddleware,
  roleMiddleware("admin"),
  planController.createPlan
);

router.put(
  "/:id",
  authMiddleware,
  roleMiddleware("admin"),
  planController.updatePlan
);

router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("admin"),
  planController.deletePlan
);

module.exports = router;