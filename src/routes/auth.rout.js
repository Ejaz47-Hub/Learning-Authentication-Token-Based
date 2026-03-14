import expres from "express"
import registerUser from "../controllers/auth.controller.js";
const router = expres.Router();


router.post("/register",registerUser)


export default router