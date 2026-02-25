import { Cashfree, CFEnvironment } from "cashfree-pg";

const cashfree = new Cashfree(
  CFEnvironment.SANDBOX,
  process.env.CASHFREE_CLIENT_ID,
  process.env.CASHFREE_CLIENT_KEY,
);

export const createCashFreeOrder = async (
  amount,
  customerId,
  customerPhone,
) => {
  try {
    const uniqueCode = `order_${Date.now()}_${Math.floor(Math.random() * 10000)}`;
    const request = {
      order_amount: amount,
      order_currency: "INR",
      order_id: uniqueCode, // ✅ unique
      customer_details: {
        customer_id: customerId,
        customer_phone: customerPhone,
      },
      order_meta: {
        return_url: `http://localhost:5000/api/payment/verify?order_id=${uniqueCode}`,
      },
    };

    const response = await cashfree.PGCreateOrder(request);

    return response.data; // ✅ IMPORTANT
  } catch (error) {
    console.error("Cashfree Error:", error.response?.data || error.message);
    throw error;
  }
};
