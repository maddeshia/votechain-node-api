const express = require("express");
const router = express.Router();

const { jwtAuthMiddleware } = require("../middleware/jwt");
const {
  addCandidateController,
  updateCandidateController,
  deleteCandidateController,
  startVotingController,
  getAllCandidateController,
  voteCountController,
} = require("../controller/candidateController");


// POST route to add a candidate
router.post("/", jwtAuthMiddleware, addCandidateController);

// Put method to the update candidate
router.put("/:candidateId", jwtAuthMiddleware, updateCandidateController);

// Delete method to the Delete candidate
router.delete("/:candidateId", jwtAuthMiddleware, deleteCandidateController);

// let's start voting
router.post("/vote/:candidateID", jwtAuthMiddleware, startVotingController);

// vote count
router.get("/vote/count", voteCountController);

// Get List of all candidates with only name and party fields
router.get("/", getAllCandidateController);

// Export router
module.exports = router;
