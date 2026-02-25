import express from "express";
import "dotenv/config";
import cors from "cors";
import helmet from "helmet";
import bodyParser from "body-parser";
import rateLimit from "express-rate-limit";
import prisma from "./src/utility/lib.js";
import crypto from "crypto";
import errorHandler from "./src/middlewares/errorHandler.middleware.js";
import logger from "./src/utils/logger.js";

import categories from "./src/routes/categories.route.js";
import products from "./src/routes/product.route.js";
import auth from "./src/routes/auth.routes.js";
import order from "./src/routes/order.routes.js";
import address from "./src/routes/address.routes.js";
import user from "./src/routes/user.routes.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(helmet());
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    message: "To Many Request !",
  }),
);

app.use(cors({ origin: "http://localhost:3000" }));

app.use(express.json());
app.use(bodyParser.raw({ type: "application/json" }));

//Test Route
app.get("/", (req, res) => {
  res.send("Hello World!");
});
//route with API versioning
app.use("/api/v1/categories", categories);
app.use("/api/v1/products", products);
app.use("/api/v1/auth", auth);
app.use("/api/v1/order", order);
app.use("/api/v1/address", address);
app.use("/api/v1/users", user);

//Web Hook For Cashfree Payment Gateway
app.post(
  "/api/v1/webhook",
  express.raw({ type: "application/json" }),
  async (req, res) => {
    const signature = req.headers["x-cf-webhook-signature"];
    const webhookSecret = process.env.CASHFREE_WEBHOOK_SECRET;

    try {
      const rawBody = req.body.toString();

      const expectedSignature = crypto
        .createHmac("sha256", webhookSecret)
        .update(rawBody)
        .digest("base64"); // ⚠ Cashfree uses base64

      if (expectedSignature !== signature) {
        return res.status(401).send("Invalid signature");
      }

      const event = JSON.parse(rawBody);

      const orderId = event?.data?.order?.order_id;
      const orderStatus = event?.data?.order?.order_status;
      const paymentId = event?.data?.payment?.cf_payment_id;

      if (orderStatus === "PAID") {
        await prisma.order.update({
          where: { cashfreeOrderId: orderId },
          data: { status: "PAID", paymentId },
        });

        logger.info(`Order ${orderId} marked as PAID`);
      }

      return res.status(200).send("Webhook processed");
    } catch (error) {
      logger.error("Error processing webhook", error);
      return res.status(500).send("Webhook error");
    }
  },
);

app.use(errorHandler);
app.listen(PORT, () => {
  logger.info(`Server running on address http://localhost:${PORT}`);
});
