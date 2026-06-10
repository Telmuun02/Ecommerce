import orderModel from "../models/orderModel.js";
import userModel from "../models/userModel.js";

const placeOrder = async (req, res) => {
    try {
        const { items } = req.body;

        if (!items || items.length === 0) {
            return res.json({ success: false, message: "Cart is empty" });
        }

        const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);

        const order = await orderModel.create({
            userId: req.userId,
            items: items.map((item) => ({
                productId: item.id,
                name: item.name,
                price: item.price,
                qty: item.qty,
                imageKey: item.imageKey,
            })),
            total,
        });

        await userModel.findByIdAndUpdate(req.userId, { cartData: {} });

        res.json({
            success: true,
            message: "Order placed successfully",
            orderId: order._id.toString(),
        });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error occurred while placing order" });
    }
};

const listOrders = async (req, res) => {
    try {
        const orders = await orderModel
            .find({ userId: req.userId })
            .sort({ date: -1 });

        res.json({
            success: true,
            orders: orders.map((order) => ({
                id: order._id.toString(),
                items: order.items,
                total: order.total,
                status: order.status,
                date: order.date,
            })),
        });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error occurred while fetching orders" });
    }
};

export { placeOrder, listOrders };
