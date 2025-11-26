import { Router } from "express";
import { getUser, getUsers } from "../controllers/user.controller.js";
import authorize from "../middlewares/auth.middleware.js";

const userRouter = Router();

userRouter.route("/").get(getUsers);

userRouter.route("/:id").get(authorize, getUser);

userRouter
  .route("/")
  .post((req, res) => res.send({ title: "Create new user" }));

userRouter.route("/:id").put((req, res) => res.send({ title: "Update user" }));

userRouter
  .route("/:id")
  .delete((req, res) => res.send({ title: "Delete user" }));

export default userRouter;
