const express = require("express");
const router = express.Router();

const { crawlAndSave } = require("../controllers/crawlController");

router.post("/", crawlAndSave);

module.exports = router;