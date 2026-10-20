const mongoose = require("mongoose");
const { GROUPS } = require("../utils/bloodHelpers");

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },
        password: {
            type: String,
            required: true,
            minlength: 6
        },
        role: {
            type: String,
            enum: ["donor", "admin"],
            default: "donor"
        },
        bloodGroup: {
            type: String,
            enum: GROUPS,
            required: true
        },
        dateOfBirth: {
            type: String,
            required: true
        },
        city: {
            type: String,
            required: true,
            trim: true
        },
        phone: {
            type: String,
            required: true,
            match: [/^\d{10}$/, "Phone number must be exactly 10 digits"]
        },
        lastDonationDate: {
            type: String,
            default: null
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("User", userSchema);
