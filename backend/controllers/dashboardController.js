const BloodStock = require("../models/BloodStock");
const Donation = require("../models/Donation");
const BloodRequest = require("../models/BloodRequest");
const { GROUPS, today } = require("../utils/bloodHelpers");

module.exports = {
    getDashboard: async (req, res) => {
        const stocks = await BloodStock.find();
        const stockMap = {};
        stocks.forEach(s => {
            stockMap[s.group] = s.units;
        });
        const stock = GROUPS.map(group => ({
            group,
            units: stockMap[group] !== undefined ? stockMap[group] : 0
        }));
        const lowStock = stock.filter(item => item.units < 5);
        const currentMonth = today().slice(0, 7);
        const donationsThisMonth = await Donation.countDocuments({
            date: { $regex: `^${currentMonth}` }
        });
        const pendingRequests = await BloodRequest.countDocuments({
            status: "Pending"
        });
        res.json({
            stock,
            lowStock,
            donationsThisMonth,
            pendingRequests
        });
    }
};
