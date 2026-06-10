import mongoose from "mongoose";

// mongoDB deer data model uusgeh

const userSchema = new mongoose.Schema({
    name: { type: String, required: true},
    email: { type: String, required: true, unique: true},
    password: { type: String, required: true},
    cartData: { type: Object, default: {} }
}, {minimize: false})

const userModel = mongoose.models.user || mongoose.model("User", userSchema);

export default userModel;