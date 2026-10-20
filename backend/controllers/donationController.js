const Donation = require("../models/Donation");
const User = require("../models/User");
const BloodStock = require("../models/BloodStock");
const Setting = require("../models/Setting");
const { isEligible, today } = require("../utils/bloodHelpers");

module.exports = {
    createDonation: async (req, res) => {
        const { donorId, units, date } = req.body;
        const donor = await User.findById(String(donorId));
        if (!donor) {
            return res.status(404).json({ message: "Donor not found" });
        }
        const parsedUnits = Number(units || 1);
        if (parsedUnits < 1 || parsedUnits > 10) {
            return res.status(400).json({ message: "Units must be between 1 and 10" });
        }
        const setting = await Setting.findOne();
        const gapDays = setting ? setting.donationGap : 90;
        const status = isEligible(donor, gapDays);
        if (!status.eligible) {
            return res.status(400).json({
                message: status.reason,
                nextEligibleDate: status.nextEligibleDate
            });
        }
        const donationDate = date || today();
        const donation = await Donation.create({
            donor: donor._id,
            bloodGroup: donor.bloodGroup,
            units: parsedUnits,
            date: donationDate
        });
        await BloodStock.findOneAndUpdate(
            { group: donor.bloodGroup },
            { $inc: { units: parsedUnits } },
            { upsert: true, new: true }
        );
        donor.lastDonationDate = donationDate;
        await donor.save();
        res.status(201).json({
            message: "Donation recorded successfully",
            donation
        });
    },

    getMyDonations: async (req, res) => {
        const donations = await Donation.find({ donor: req.user.id }).sort({ date: -1 });
        res.json(donations);
    },

    getAllDonations: async (req, res) => {
        const donations = await Donation.find().populate("donor", "name email phone city").sort({ date: -1 });
        res.json(donations);
    }
};
