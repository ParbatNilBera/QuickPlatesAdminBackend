import PDFDocument from "pdfkit";
import prisma from "../utility/lib.js";
import sendResponse from "../utils/responseHandler.js";
import logger from "../utils/logger.js";
import nodemailer from "nodemailer";
import { createCashFreeOrder } from "../../payment/payment.js";
export const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export const getOrders = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    const skip = (page - 1) * limit;

    const orders = await prisma.order.findMany({
      include: { user: true },
      skip,
      take: limit,
    });

    return sendResponse(res, 200, "Orders fetched successfully", { orders });
  } catch (error) {
    logger.error("Server Error while Fetching order", error);
    return sendResponse(
      res,
      500,
      "Server Error while fetching orders",
      null,
      error,
    );
  }
};

export const getUserOrders = async (req, res) => {
  try {
    const userId = req.user.userId;

    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(50, Math.max(1, parseInt(req.query.limit) || 10));

    const skip = (page - 1) * limit;

    const [orders, totalOrders] = await Promise.all([
      prisma.order.findMany({
        where: { userId },
        orderBy: { createdAt: "desc" },
        skip,
        take: limit,
      }),
      prisma.order.count({
        where: { userId },
      }),
    ]);

    const totalPages = Math.ceil(totalOrders / limit);

    return sendResponse(res, 200, "Orders fetched successfully", {
      orders,
      pagination: {
        totalOrders,
        totalPages,
        currentPage: page,
        limit,
      },
    });
  } catch (error) {
    logger.error("Server Error while Fetching order", error);
    return sendResponse(
      res,
      500,
      "Server Error while fetching orders",
      null,
      error,
    );
  }
};

export const getOrder = async (req, res) => {
  try {
    const { id } = req.params;
    const order = await prisma.order.findUnique({
      where: { id },
      include: { user: true },
    });
    if (!order) {
      return sendResponse(res, 404, "Order not found");
    }
    return sendResponse(res, 200, "Order fetched successfully", { order });
  } catch (error) {
    logger.error("Server Error while Fetching order", error);
    return sendResponse(
      res,
      500,
      "Server Error while fetching orders",
      null,
      error,
    );
  }
};

export const updateOrder = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const order = await prisma.order.update({
      where: { id },
      data: { status },
    });
    return sendResponse(res, 200, "Order Updated successfully", { order });
  } catch (error) {
    logger.error("Server Error while Fetching order", error);
    return sendResponse(
      res,
      500,
      "Server Error while fetching orders",
      null,
      error,
    );
  }
};

export const createCashFreeOrderController = async (req, res) => {
  try {
    const { amount } = req.body;
    const userId = req.user.userId;

    const user = await prisma.user.findUnique({
      where: { id: userId },
    });
    if (!user || !user.phone) {
      return sendResponse(
        res,
        400,
        "User phone number is required for payment",
      );
    }
    const paymentData = await createCashFreeOrder(amount, userId, user.phone);

    return sendResponse(res, 200, "Cashfree Order Created Successfully", {
      paymentSessionId: paymentData.payment_session_id,
      orderId: paymentData.order_id,
    });
  } catch (error) {
    logger.error("Cashfree order creation failed", error);

    return sendResponse(
      res,
      500,
      "Failed to create Cashfree order",
      null,
      error.message,
    );
  }
};

export const createOrder = async (req, res) => {
  try {
    const {
      items,
      totalAmount,
      address,
      paymentMethod,
      paymentId,
      cashfreeOrderId,
    } = req.body;
    const order = await prisma.order.create({
      data: {
        userId: req.user.userId,
        items,
        totalAmount,
        address,
        paymentMethod,
        paymentId,
        cashfreeOrderId,
        status: paymentMethod === "COD" ? "Pending" : "Paid",
      },
    });
    const user = await prisma.user.findUnique({
      where: { id: req.user.userId },
    });

    if (!user || !user.email) {
      logger.warn("User not found or email missing for order confirmation");
      return sendResponse(
        res,
        200,
        "Order created but user email not found for confirmation",
        { order },
      );
    }
    const pdfDoc = new PDFDocument();
    let buffers = [];

    pdfDoc.on("data", (data) => buffers.push(data));

    pdfDoc.on("end", async () => {
      try {
        const pdfData = Buffer.concat(buffers);

        // ✅ Fix UL closing
        let itemsHtml = "<ul>";
        items.forEach((item) => {
          itemsHtml += `<li>${item.quantity} - ${item.productId} x ₹${item.price}</li>`;
        });
        itemsHtml += "</ul>";

        const mailOptions = {
          from: `${process.env.EMAIL_FROM_NAME} <${process.env.EMAIL_USER}>`,
          to: user.email,
          subject: "Thank You for Your Order",
          html: `
      <h2>Order Confirmation</h2>
      <p>Hi ${user.name || "Customer"},</p>
      <p>Your order has been placed successfully.</p>
      <p><strong>Order ID:</strong> ${order.id}</p>
      <p><strong>Total:</strong> ₹${totalAmount}</p>
      ${itemsHtml}
    `,
          attachments: [
            {
              filename: `Order_${order.id}.pdf`,
              content: pdfData,
              contentType: "application/pdf",
            },
          ],
        };

        // ✅ SEND EMAIL
        await transporter.sendMail(mailOptions);
      } catch (error) {
        logger.error("Email failed but order created", error);
      }
    });

    // ✅ Generate PDF content
    pdfDoc.fontSize(20).text("Invoice", { align: "center" });
    pdfDoc.moveDown();
    pdfDoc.fontSize(14).text(`Order ID: ${order.id}`);
    pdfDoc.text(`Payment Method: ${paymentMethod}`);
    pdfDoc.text(`Total Amount: ₹${totalAmount}`);
    pdfDoc.moveDown();

    pdfDoc.fontSize(16).text("Order Items:");
    items.forEach((item) => {
      pdfDoc
        .fontSize(12)
        .text(`${item.quantity} - ${item.productId} x ₹${item.price}`);
    });

    pdfDoc.moveDown();
    pdfDoc.fontSize(16).text("Shipping Address:");
    pdfDoc.fontSize(12).text(`${address.name}`);
    pdfDoc.text(`${address.flat}, ${address.street}`);
    pdfDoc.text(`${address.locality}, ${address.pincode}`);

    pdfDoc.end();

    return sendResponse(res, 200, "Order created successfully", order);
  } catch (error) {
    logger.error("Server Error while creating order", error);
    return sendResponse(
      res,
      500,
      "Server Error while creating order",
      null,
      error,
    );
  }
};
