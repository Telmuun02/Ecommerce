import jwt from "jsonwebtoken";

const adminAuth = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader) {
            return res.json({ success: false, message: "Unauthorized" });
        }

        const token = authHeader.startsWith("Bearer ")
            ? authHeader.slice(7)
            : authHeader;

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        if (decoded.id !== "admin") {
            return res.json({ success: false, message: "Unauthorized" });
        }

        next();
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Unauthorized" });
    }
};

export default adminAuth;
