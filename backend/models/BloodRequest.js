const mongoose = require("mongoose");
const { GROUPS } = require("../utils/bloodHelpers");

const bloodRequestSchema = new mongoose.Schema(
    {
        patientName: {
            type: String,
            required: true,
            trim: true
        },
        bloodGroup: {
            type: String,
            enum: GROUPS,
            required: true
        },
        units: {
            type: Number,
            required: true,
            min: 1
        },
        hospital: {
            type: String,
            required: true,
            trim: true
        },
        requiredBy: {
            type: String,
            required: true
        },
        status: {
            type: String,
            enum: ["Pending", "Approved", "Fulfilled", "Rejected"],
            default: "Pending"
        },
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("BloodRequest", bloodRequestSchema);
