const express = require("express");
const router = express.Router();
const settingController = require("../controllers/settingController");
const { authHandler, allowRoles } = require("../middleware/authHandler");

router.get("/", authHandler, allowRoles("admin"), settingController.getSettings);
router.put("/", authHandler, allowRoles("admin"), settingController.updateSettings);

module.exports = router;
