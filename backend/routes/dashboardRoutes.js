const express = require("express");
const router = express.Router();
const dashboardController = require("../controllers/dashboardController");
const { authHandler, allowRoles } = require("../middleware/authHandler");

router.get("/", authHandler, allowRoles("admin"), dashboardController.getDashboard);

module.exports = router;
