import productModel from "../models/productModel.js";

const formatProduct = (product) => ({
    id: product._id.toString(),
    name: product.name,
    desc: product.description,
    price: product.price,
    imageKey: product.imageKey,
    cat: product.cat,
    tags: product.tags,
});

const addProduct = async (req, res) => {
    try {
        const { name, description, price, cat, tags, imageKey } = req.body;

        const product = await productModel.create({
            name,
            description,
            price: Number(price),
            cat,
            tags: typeof tags === "string" ? JSON.parse(tags) : tags,
            imageKey,
        });

        res.json({ success: true, product: formatProduct(product) });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error occurred while adding product" });
    }
};

const listProduct = async (req, res) => {
    try {
        const products = await productModel.find({}).sort({ _id: 1 });
        res.json({ success: true, products: products.map(formatProduct) });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error occurred while fetching products" });
    }
};

const removeProduct = async (req, res) => {
    try {
        await productModel.findByIdAndDelete(req.body.id);
        res.json({ success: true, message: "Product removed successfully" });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error occurred while removing product" });
    }
};

const singleProduct = async (req, res) => {
    try {
        const productId = req.query.productId || req.params.productId;

        if (!productId) {
            return res.json({ success: false, message: "Product ID is required" });
        }

        const product = await productModel.findById(productId);

        if (!product) {
            return res.json({ success: false, message: "Product not found" });
        }

        res.json({ success: true, product: formatProduct(product) });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error occurred while fetching product" });
    }
};

export { addProduct, listProduct, removeProduct, singleProduct };
