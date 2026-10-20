const mongoose = require("mongoose");
const { GROUPS } = require("../utils/bloodHelpers");

const donationSchema = new mongoose.Schema(
    {
        donor: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        bloodGroup: {
            type: String,
            enum: GROUPS,
            required: true
        },
        units: {
            type: Number,
            required: true,
            min: 1,
            max: 10
        },
        date: {
            type: String,
            required: true
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Donation", donationSchema);
