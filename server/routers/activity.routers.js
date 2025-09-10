import express from "express";
import activityController from "../controllers/activity.controller.js";
// import authMiddleware from "../middleware/authJwt.js";

const router = express.Router();
// const { verifyToken, isAdmin, isModOrAdmin } = authMiddleware;

// POST http://localhost:5000/api/v1/restaurants
router.post(
  "/",
  activityController.createActivity
);

// GET http://localhost:5000/api/v1/restaurants
router.get("/",  activityController.getAllActivities); // public

// GET http://localhost:5000/api/v1/restaurants/:id
router.get("/:id", activityController.getById); // public

// PUT http://localhost:5000/api/v1/restaurants/:id
router.put(
  "/:id",
  activityController.updateActivity
);

// DELETE http://localhost:5000/api/v1/restaurants/:id
router.delete(
  "/:id",
  activityController.deleteById
);

export default router;
