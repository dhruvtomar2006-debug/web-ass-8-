require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");
const Donation = require("./models/Donation");
const BloodStock = require("./models/BloodStock");
const BloodRequest = require("./models/BloodRequest");
const Setting = require("./models/Setting");
const { today, GROUPS } = require("./utils/bloodHelpers");

const seed = async () => {
    const uri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/bloodbank";
    await mongoose.connect(uri);

    await User.deleteMany();
    await Donation.deleteMany();
    await BloodStock.deleteMany();
    await BloodRequest.deleteMany();
    await Setting.deleteMany();

    await Setting.create({ donationGap: 90 });

    const hashedPassword = await bcrypt.hash("password123", 10);

    const admin = await User.create({
        name: "Admin User",
        email: "admin@bloodbank.org",
        password: hashedPassword,
        role: "admin",
        bloodGroup: "O+",
        dateOfBirth: "1985-05-15",
        city: "Mumbai",
        phone: "9876543210"
    });

    const curr = new Date(today() + "T00:00:00");
    const subDays = (n) => {
        const d = new Date(curr);
        d.setDate(d.getDate() - n);
        return d.toLocaleDateString("en-CA");
    };
    const addDays = (n) => {
        const d = new Date(curr);
        d.setDate(d.getDate() + n);
        return d.toLocaleDateString("en-CA");
    };

    const donorsData = [
        { name: "Rahul Sharma", email: "rahul@example.com", bloodGroup: "A+", dateOfBirth: "1998-04-12", city: "Mumbai", phone: "9820112233", lastDonationDate: subDays(120) },
        { name: "Priya Patel", email: "priya@example.com", bloodGroup: "O+", dateOfBirth: "1995-08-20", city: "Delhi", phone: "9811223344", lastDonationDate: null },
        { name: "Amit Verma", email: "amit@example.com", bloodGroup: "B+", dateOfBirth: "2001-01-15", city: "Bengaluru", phone: "9845112233", lastDonationDate: subDays(100) },
        { name: "Sneha Rao", email: "sneha@example.com", bloodGroup: "AB+", dateOfBirth: "1996-11-30", city: "Pune", phone: "9890112233", lastDonationDate: subDays(95) },
        { name: "Vikram Singh", email: "vikram@example.com", bloodGroup: "O-", dateOfBirth: "1990-03-25", city: "Mumbai", phone: "9821114455", lastDonationDate: subDays(150) },
        { name: "Ananya Iyer", email: "ananya@example.com", bloodGroup: "A-", dateOfBirth: "1988-07-14", city: "Jaipur", phone: "9829112233", lastDonationDate: null },
        { name: "Karthik Nair", email: "karthik@example.com", bloodGroup: "B-", dateOfBirth: "1994-10-05", city: "Chennai", phone: "9840112233", lastDonationDate: subDays(92) },
        { name: "Pooja Das", email: "pooja@example.com", bloodGroup: "AB-", dateOfBirth: "1992-12-18", city: "Kolkata", phone: "9830112233", lastDonationDate: null },
        { name: "Rohan Mehta", email: "rohan@example.com", bloodGroup: "A+", dateOfBirth: "1999-05-10", city: "Mumbai", phone: "9820998877", lastDonationDate: subDays(20) },
        { name: "Neha Gupta", email: "neha@example.com", bloodGroup: "O+", dateOfBirth: "2000-09-02", city: "Delhi", phone: "9811998877", lastDonationDate: subDays(45) },
        { name: "Aryan Joshi", email: "aryan@example.com", bloodGroup: "B+", dateOfBirth: "2010-06-15", city: "Mumbai", phone: "9820776655", lastDonationDate: null },
        { name: "Ramesh Kulkarni", email: "ramesh@example.com", bloodGroup: "O-", dateOfBirth: "1956-01-10", city: "Pune", phone: "9890776655", lastDonationDate: subDays(180) },
        { name: "Deepak Chopra", email: "deepak@example.com", bloodGroup: "A-", dateOfBirth: "2002-02-28", city: "Delhi", phone: "9810554433", lastDonationDate: null },
        { name: "Sunita Deshmukh", email: "sunita@example.com", bloodGroup: "B-", dateOfBirth: "1991-06-19", city: "Mumbai", phone: "9820554433", lastDonationDate: subDays(110) }
    ];

    const donors = [];
    for (const d of donorsData) {
        const donor = await User.create({
            ...d,
            password: hashedPassword,
            role: "donor"
        });
        donors.push(donor);
    }

    const stockLevels = {
        "A+": 12,
        "A-": 6,
        "B+": 15,
        "B-": 4,
        "AB+": 8,
        "AB-": 3,
        "O+": 20,
        "O-": 2
    };

    for (const group of GROUPS) {
        await BloodStock.create({
            group,
            units: stockLevels[group] || 0
        });
    }

    const donationsData = [
        { donor: donors[0]._id, bloodGroup: donors[0].bloodGroup, units: 1, date: subDays(5) },
        { donor: donors[2]._id, bloodGroup: donors[2].bloodGroup, units: 2, date: subDays(8) },
        { donor: donors[3]._id, bloodGroup: donors[3].bloodGroup, units: 1, date: subDays(12) },
        { donor: donors[4]._id, bloodGroup: donors[4].bloodGroup, units: 1, date: subDays(15) },
        { donor: donors[6]._id, bloodGroup: donors[6].bloodGroup, units: 1, date: subDays(18) },
        { donor: donors[13]._id, bloodGroup: donors[13].bloodGroup, units: 2, date: subDays(22) },
        { donor: donors[0]._id, bloodGroup: donors[0].bloodGroup, units: 1, date: subDays(40) },
        { donor: donors[2]._id, bloodGroup: donors[2].bloodGroup, units: 1, date: subDays(50) },
        { donor: donors[4]._id, bloodGroup: donors[4].bloodGroup, units: 2, date: subDays(65) },
        { donor: donors[6]._id, bloodGroup: donors[6].bloodGroup, units: 1, date: subDays(80) },
        { donor: donors[13]._id, bloodGroup: donors[13].bloodGroup, units: 1, date: subDays(95) }
    ];

    for (const don of donationsData) {
        await Donation.create(don);
    }

    const requestsData = [
        { patientName: "Aarav Shah", bloodGroup: "A+", units: 2, hospital: "Lilavati Hospital", requiredBy: addDays(2), status: "Pending", createdBy: donors[0]._id },
        { patientName: "Meera Sen", bloodGroup: "O-", units: 5, hospital: "Apollo Hospital", requiredBy: addDays(1), status: "Pending", createdBy: donors[1]._id },
        { patientName: "Kabir Malhotra", bloodGroup: "B+", units: 1, hospital: "Fortis Hospital", requiredBy: addDays(4), status: "Pending", createdBy: donors[2]._id },
        { patientName: "Tanvi Saxena", bloodGroup: "AB+", units: 2, hospital: "Max Healthcare", requiredBy: addDays(3), status: "Approved", createdBy: donors[3]._id },
        { patientName: "Sanjay Singhania", bloodGroup: "O+", units: 3, hospital: "AIIMS", requiredBy: addDays(2), status: "Approved", createdBy: donors[4]._id },
        { patientName: "Kavita Reddy", bloodGroup: "A-", units: 1, hospital: "Manipal Hospital", requiredBy: subDays(1), status: "Fulfilled", createdBy: donors[5]._id },
        { patientName: "Gaurav Bhatt", bloodGroup: "B-", units: 2, hospital: "Tata Memorial", requiredBy: subDays(3), status: "Fulfilled", createdBy: donors[6]._id },
        { patientName: "Ishaan Kapoor", bloodGroup: "AB-", units: 4, hospital: "Ruby Hall Clinic", requiredBy: subDays(2), status: "Rejected", createdBy: donors[7]._id },
        { patientName: "Alok Nanda", bloodGroup: "O+", units: 6, hospital: "Hinduja Hospital", requiredBy: subDays(4), status: "Rejected", createdBy: donors[0]._id }
    ];

    for (const reqItem of requestsData) {
        await BloodRequest.create(reqItem);
    }

    console.log("Database seeded successfully: 1 admin, 14 donors, 8 stock records, 11 donations, 9 requests.");
    process.exit(0);
};

seed();
