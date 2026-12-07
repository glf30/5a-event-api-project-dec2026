const express = require("express");
const router = express.Router();

const { createBooking } = require("./bookingsController");

router.post("/", createBooking);

module.exports = router;