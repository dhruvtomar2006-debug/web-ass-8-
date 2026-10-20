const express = require("express");
const router = express.Router();
const donationController = require("../controllers/donationController");
const { authHandler, allowRoles } = require("../middleware/authHandler");

router.post("/", authHandler, allowRoles("admin"), donationController.createDonation);
router.get("/my", authHandler, donationController.getMyDonations);
router.get("/", authHandler, allowRoles("admin"), donationController.getAllDonations);

module.exports = router;
