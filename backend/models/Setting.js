const mongoose = require("mongoose");

const settingSchema = new mongoose.Schema(
    {
        donationGap: {
            type: Number,
            required: true,
            min: 30,
            max: 365,
            default: 90
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Setting", settingSchema);
