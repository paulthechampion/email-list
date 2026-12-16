const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
    googleId: { type: String },
    name: { type: String },
    email: { type: String },
    photo: { type: String },
    credits: { type: Number, default: 0 }
})

module.exports = mongoose.model("email-user", userSchema)
