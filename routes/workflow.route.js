import { Router } from "express";
import { sendRemainders } from "../controllers/workflow.controller.js";

const workflowRouter = Router();

workflowRouter.route("/subscription/reminder").post(sendRemainders);

export default workflowRouter;
