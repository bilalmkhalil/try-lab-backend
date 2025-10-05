import { Router } from "express";
import { register, signIn } from "../controller/auth.js";

const router = Router();

router.post("/auth/register", register);
router.get("/auth/sign", signIn);

export default router;
