import express from "express";
import {
  createCollege,
  deleteCollege,
  getAllColleges,
  getCollegeById,
  updateCollege,
} from "../controllers/collegeController.js";

const router = express.Router();

router.get("/", getAllColleges);
router.get("/:id", getCollegeById);
router.post("/", createCollege);
router.put("/:id", updateCollege);
router.delete("/:id", deleteCollege);

export default router;
