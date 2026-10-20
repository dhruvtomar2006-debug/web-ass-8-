const Setting = require("../models/Setting");

module.exports = {
    getSettings: async (req, res) => {
        let setting = await Setting.findOne();
        if (!setting) {
            setting = await Setting.create({ donationGap: 90 });
        }
        res.json({ donationGap: setting.donationGap });
    },

    updateSettings: async (req, res) => {
        const { donationGap } = req.body;
        const gap = Number(donationGap);
        if (!gap || gap < 30 || gap > 365) {
            return res.status(400).json({ message: "Donation gap must be between 30 and 365 days" });
        }
        const setting = await Setting.findOneAndUpdate(
            {},
            { donationGap: gap },
            { new: true, upsert: true, runValidators: true }
        );
        res.json({
            message: "Settings updated successfully",
            donationGap: setting.donationGap
        });
    }
};
