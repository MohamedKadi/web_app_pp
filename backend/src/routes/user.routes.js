import { Router } from "express";
import { getAll, getOne, updateOne, deleteOne } from "../controllers/user.controller.js";
import { protect } from "../middlewares/auth.middleware.js";

const router = Router();

// All user routes require a valid JWT
router.use(protect);

router.get("/",      getAll);
router.get("/:id",   getOne);
router.put("/:id",   updateOne);
router.delete("/:id",deleteOne);

export default router;
