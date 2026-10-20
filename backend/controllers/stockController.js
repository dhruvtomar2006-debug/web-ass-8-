const BloodStock = require("../models/BloodStock");
const { GROUPS } = require("../utils/bloodHelpers");

module.exports = {
    getStock: async (req, res) => {
        const stocks = await BloodStock.find();
        const stockMap = {};
        stocks.forEach(s => {
            stockMap[s.group] = s.units;
        });
        const result = GROUPS.map(group => ({
            group,
            units: stockMap[group] !== undefined ? stockMap[group] : 0
        }));
        res.json(result);
    }
};
