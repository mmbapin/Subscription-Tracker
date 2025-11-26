import { Router } from "express";
import { signin, signout, signup } from "../controllers/auth.controller.js";

const authRouter = Router();

authRouter.route("/signup").post(signup);

authRouter.route("/signin").post(signin);

authRouter.route("/signout").post(signout);

export default authRouter;
