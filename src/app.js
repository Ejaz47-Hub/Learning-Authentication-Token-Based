import express from "express"
import router from "./routes/auth.rout.js";
import registerUser from "./controllers/auth.controller.js";
import cookieParser from "cookie-parser";

const app = express()
app.use(express.json())
app.use(cookieParser())
router.use(express.json())


app.use("/api/auth", registerUser)

export default app;