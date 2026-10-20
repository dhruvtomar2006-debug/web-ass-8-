const express = require("express");
const router = express.Router();
const requestController = require("../controllers/requestController");
const { authHandler, allowRoles } = require("../middleware/authHandler");

router.post("/", authHandler, requestController.createRequest);
router.get("/my", authHandler, requestController.getMyRequests);
router.get("/", authHandler, allowRoles("admin"), requestController.getAllRequests);
router.get("/:id", authHandler, requestController.getRequestById);
router.put("/:id", authHandler, requestController.updateRequest);
router.delete("/:id", authHandler, requestController.deleteRequest);
router.patch("/:id/status", authHandler, allowRoles("admin"), requestController.updateStatus);

module.exports = router;
