const express = require("express");
const router = express.Router();
const stockController = require("../controllers/stockController");
const { authHandler } = require("../middleware/authHandler");

router.get("/", authHandler, stockController.getStock);

module.exports = router;
