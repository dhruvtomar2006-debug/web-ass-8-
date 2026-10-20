const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const Setting = require("../models/Setting");
const { isEligible } = require("../utils/bloodHelpers");

module.exports = {
    register: async (req, res) => {
        const { name, email, password, bloodGroup, dateOfBirth, city, phone } = req.body;
        if (!password || password.length < 6) {
            return res.status(400).json({ message: "Password must be at least 6 characters" });
        }
        const cleanEmail = String(email || "").toLowerCase().trim();
        const existing = await User.findOne({ email: cleanEmail });
        if (existing) {
            return res.status(409).json({ message: "Email already registered" });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await User.create({
            name,
            email: cleanEmail,
            password: hashedPassword,
            role: "donor",
            bloodGroup,
            dateOfBirth,
            city,
            phone
        });
        const token = jwt.sign(
            { id: user._id, role: user.role },
            process.env.JWT_SECRET || "blood_bank_jwt_secret_key_12345",
            { expiresIn: "1d" }
        );
        res.status(201).json({
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                bloodGroup: user.bloodGroup,
                dateOfBirth: user.dateOfBirth,
                city: user.city,
                phone: user.phone,
                lastDonationDate: user.lastDonationDate
            }
        });
    },

    login: async (req, res) => {
        const { email, password } = req.body;
        const cleanEmail = String(email || "").toLowerCase().trim();
        const user = await User.findOne({ email: cleanEmail });
        if (!user) {
            return res.status(400).json({ message: "Invalid email or password" });
        }
        const match = await bcrypt.compare(String(password || ""), user.password);
        if (!match) {
            return res.status(400).json({ message: "Invalid email or password" });
        }
        const token = jwt.sign(
            { id: user._id, role: user.role },
            process.env.JWT_SECRET || "blood_bank_jwt_secret_key_12345",
            { expiresIn: "1d" }
        );
        res.json({
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                bloodGroup: user.bloodGroup,
                dateOfBirth: user.dateOfBirth,
                city: user.city,
                phone: user.phone,
                lastDonationDate: user.lastDonationDate
            }
        });
    },

    getMe: async (req, res) => {
        const user = await User.findById(req.user.id).select("-password");
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        const setting = await Setting.findOne();
        const gapDays = setting ? setting.donationGap : 90;
        const eligibility = isEligible(user, gapDays);
        res.json({ user, eligibility });
    }
};
