const express = require("express");
const { topUsers } = require("../controllers/analyticsController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/top-users", protect, topUsers);

module.exports = router;
