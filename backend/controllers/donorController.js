const User = require("../models/User");
const Donation = require("../models/Donation");
const Setting = require("../models/Setting");
const { isEligible } = require("../utils/bloodHelpers");

module.exports = {
    getDonors: async (req, res) => {
        const query = { role: "donor" };
        if (req.query.bloodGroup) {
            query.bloodGroup = String(req.query.bloodGroup);
        }
        if (req.query.city) {
            query.city = new RegExp("^" + String(req.query.city).trim() + "$", "i");
        }
        const donors = await User.find(query).select("-password").sort({ name: 1 });
        const setting = await Setting.findOne();
        const gapDays = setting ? setting.donationGap : 90;
        const eligibleDonors = donors
            .map(donor => {
                const status = isEligible(donor, gapDays);
                return { ...donor.toObject(), eligibility: status };
            })
            .filter(item => item.eligibility.eligible);
        res.json(eligibleDonors);
    },

    getDonorById: async (req, res) => {
        const donor = await User.findById(String(req.params.id)).select("-password");
        if (!donor) {
            return res.status(404).json({ message: "Donor not found" });
        }
        const setting = await Setting.findOne();
        const gapDays = setting ? setting.donationGap : 90;
        const eligibility = isEligible(donor, gapDays);
        const donations = await Donation.find({ donor: donor._id }).sort({ date: -1 });
        res.json({ donor, eligibility, donations });
    }
};
