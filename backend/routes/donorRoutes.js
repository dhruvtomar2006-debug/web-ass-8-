const express = require("express");
const router = express.Router();
const donorController = require("../controllers/donorController");
const { authHandler, allowRoles } = require("../middleware/authHandler");

router.get("/", authHandler, allowRoles("admin"), donorController.getDonors);
router.get("/:id", authHandler, allowRoles("admin"), donorController.getDonorById);

module.exports = router;
