import userModel from "../models/userModel.js";
import validator from "validator";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const createToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "1d" });
};

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await userModel.findOne({ email });

        if (!user) {
            return res.json({ success: false, message: "User not found" });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.json({ success: false, message: "Invalid password" });
        }

        const token = createToken(user._id);
        res.json({
            success: true,
            message: "User logged in successfully",
            token,
            user: { name: user.name, email: user.email },
        });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error occurred while logging in user" });
    }
};

const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const exists = await userModel.findOne({ email });

        if (exists) {
            return res.json({ success: false, message: "User already exists" });
        }

        if (!validator.isEmail(email)) {
            return res.json({ success: false, message: "Invalid email" });
        }

        if (password.length < 8) {
            return res.json({ success: false, message: "Password must be at least 8 characters" });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const user = await userModel.create({
            name,
            email,
            password: hashedPassword,
        });

        const token = createToken(user._id);

        res.json({
            success: true,
            message: "User registered successfully",
            token,
            user: { name: user.name, email: user.email },
        });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error occurred while registering user" });
    }
};

const adminLogin = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) {
            const token = createToken("admin");
            return res.json({ success: true, message: "Admin logged in successfully", token });
        }

        res.json({ success: false, message: "Invalid admin credentials" });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error occurred while logging in admin" });
    }
};

export { loginUser, registerUser, adminLogin };
