import userModel from "../models/userModel.js";
import productModel from "../models/productModel.js";

const getCart = async (req, res) => {
    try {
        const user = await userModel.findById(req.userId);

        if (!user) {
            return res.json({ success: false, message: "User not found" });
        }

        const cartData = user.cartData || {};
        const productIds = Object.keys(cartData);

        if (productIds.length === 0) {
            return res.json({ success: true, cart: [] });
        }

        const products = await productModel.find({ _id: { $in: productIds } });
        const cart = products.map((product) => ({
            id: product._id.toString(),
            name: product.name,
            price: product.price,
            imageKey: product.imageKey,
            cat: product.cat,
            tags: product.tags,
            desc: product.description,
            qty: cartData[product._id.toString()],
        }));

        res.json({ success: true, cart });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error occurred while fetching cart" });
    }
};

const updateCart = async (req, res) => {
    try {
        const { cart } = req.body;
        const cartData = {};

        for (const item of cart) {
            if (item.qty > 0) {
                cartData[item.id] = item.qty;
            }
        }

        await userModel.findByIdAndUpdate(req.userId, { cartData });
        res.json({ success: true, message: "Cart updated" });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error occurred while updating cart" });
    }
};

export { getCart, updateCart };
