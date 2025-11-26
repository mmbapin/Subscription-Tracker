import { Router } from "express";
import authorize from "../middlewares/auth.middleware.js";
import {
  createSubscription,
  getAllSubscriptions,
  getSubscriptionDetails,
  getUserSubscriptions,
} from "../controllers/subscription.controller.js";

const subscriptionRouter = Router();

subscriptionRouter.route("/").get(getAllSubscriptions);

subscriptionRouter.route("/:id").get(getSubscriptionDetails);

subscriptionRouter.route("/").post(authorize, createSubscription);

subscriptionRouter
  .route("/")
  .put((req, res) => res.send({ title: "Update subscription" }));

subscriptionRouter
  .route("/")
  .delete((req, res) => res.send({ title: "Delete subscriptions" }));

subscriptionRouter.route("/user/:id").get(authorize, getUserSubscriptions);

subscriptionRouter
  .route("/:id/cancel")
  .put((req, res) => res.send({ title: "Cancel subscriptions" }));

subscriptionRouter
  .route("/upcoming-renewals")
  .get((req, res) =>
    res.send({ title: "Get upcoming subscriptions renewals" })
  );

export default subscriptionRouter;
