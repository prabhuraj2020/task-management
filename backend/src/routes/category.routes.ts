import { Router } from "express";
import {
  createCategory,
  getCategories,
  deleteCategory
} from "../controllers/category.controller";
import { protect } from "../middleware/auth.middleware";

const router = Router();

router.use(protect);
router.post("/", createCategory);
router.get("/", getCategories);
router.delete("/:id", deleteCategory);

export default router;
