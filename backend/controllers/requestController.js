const BloodRequest = require("../models/BloodRequest");
const BloodStock = require("../models/BloodStock");
const { COMPATIBILITY_MAP } = require("../utils/bloodHelpers");

const nextStatusMap = {
    "Pending": ["Approved", "Rejected"],
    "Approved": ["Fulfilled", "Rejected"],
    "Fulfilled": [],
    "Rejected": []
};

module.exports = {
    createRequest: async (req, res) => {
        const { patientName, bloodGroup, units, hospital, requiredBy } = req.body;
        const request = await BloodRequest.create({
            patientName,
            bloodGroup,
            units: Number(units),
            hospital,
            requiredBy,
            createdBy: req.user.id,
            status: "Pending"
        });
        res.status(201).json({
            message: "Blood request created successfully",
            request
        });
    },

    getMyRequests: async (req, res) => {
        const requests = await BloodRequest.find({ createdBy: req.user.id }).sort({ createdAt: -1 });
        res.json(requests);
    },

    getAllRequests: async (req, res) => {
        const requests = await BloodRequest.find().populate("createdBy", "name email phone").sort({ createdAt: -1 });
        res.json(requests);
    },

    getRequestById: async (req, res) => {
        const request = await BloodRequest.findById(String(req.params.id)).populate("createdBy", "name email phone");
        if (!request) {
            return res.status(404).json({ message: "Blood request not found" });
        }
        const isOwner = String(request.createdBy._id || request.createdBy) === req.user.id;
        if (req.user.role !== "admin" && !isOwner) {
            return res.status(403).json({ message: "Access forbidden" });
        }
        res.json(request);
    },

    updateRequest: async (req, res) => {
        const request = await BloodRequest.findById(String(req.params.id));
        if (!request) {
            return res.status(404).json({ message: "Blood request not found" });
        }
        const isOwner = String(request.createdBy) === req.user.id;
        if (req.user.role !== "admin" && !isOwner) {
            return res.status(403).json({ message: "Access forbidden" });
        }
        if (request.status !== "Pending") {
            return res.status(400).json({ message: "Only pending requests can be edited" });
        }
        const { patientName, bloodGroup, units, hospital, requiredBy } = req.body;
        if (patientName) request.patientName = patientName;
        if (bloodGroup) request.bloodGroup = bloodGroup;
        if (units) request.units = Number(units);
        if (hospital) request.hospital = hospital;
        if (requiredBy) request.requiredBy = requiredBy;
        await request.save();
        res.json({
            message: "Blood request updated successfully",
            request
        });
    },

    deleteRequest: async (req, res) => {
        const request = await BloodRequest.findById(String(req.params.id));
        if (!request) {
            return res.status(404).json({ message: "Blood request not found" });
        }
        const isOwner = String(request.createdBy) === req.user.id;
        if (req.user.role !== "admin" && !isOwner) {
            return res.status(403).json({ message: "Access forbidden" });
        }
        if (request.status !== "Pending") {
            return res.status(400).json({ message: "Only pending requests can be deleted" });
        }
        await BloodRequest.findByIdAndDelete(req.params.id);
        res.json({ message: "Blood request deleted successfully" });
    },

    updateStatus: async (req, res) => {
        const { status } = req.body;
        const request = await BloodRequest.findById(String(req.params.id));
        if (!request) {
            return res.status(404).json({ message: "Blood request not found" });
        }
        const allowed = nextStatusMap[request.status] || [];
        if (!allowed.includes(status)) {
            return res.status(400).json({
                message: `Cannot change status from ${request.status} to ${status}`
            });
        }
        if (status === "Fulfilled") {
            const updatedStock = await BloodStock.findOneAndUpdate(
                { group: request.bloodGroup, units: { $gte: request.units } },
                { $inc: { units: -request.units } },
                { new: true }
            );
            if (!updatedStock) {
                const compatible = COMPATIBILITY_MAP[request.bloodGroup] || [];
                const available = await BloodStock.find({
                    group: { $in: compatible },
                    units: { $gte: request.units }
                });
                const suggestions = available.map(s => ({
                    group: s.group,
                    units: s.units
                }));
                return res.status(409).json({
                    message: "Not enough stock",
                    suggestions
                });
            }
        }
        request.status = status;
        await request.save();
        res.json({
            message: `Status updated to ${status}`,
            request
        });
    }
};
