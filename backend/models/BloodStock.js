const mongoose = require("mongoose");
const { GROUPS } = require("../utils/bloodHelpers");

const bloodStockSchema = new mongoose.Schema(
    {
        group: {
            type: String,
            enum: GROUPS,
            required: true,
            unique: true
        },
        units: {
            type: Number,
            required: true,
            default: 0,
            min: 0
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("BloodStock", bloodStockSchema);
