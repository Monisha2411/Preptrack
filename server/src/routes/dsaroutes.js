const express = require("express");

const router = express.Router();

const {
  addProblem,
  getProblems,
  deleteProblem,
  updateProblem,
} = require("../controllers/dsaController");

// Add Problem
router.post("/", addProblem);

// Get All Problems
router.get("/", getProblems);

// Update Problem
router.put("/:id", updateProblem);

// Delete Problem
router.delete("/:id", deleteProblem);

module.exports = router;