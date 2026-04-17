const express = require("express");
const hashController = require("../controllers/hashController");

const router = express.Router();

router.get("/", hashController.showHome);
router.post("/", hashController.handleSubmit);
router.post("/hash", hashController.hashText);
router.post("/verify", hashController.verifyHash);
router.post("/download", hashController.downloadHash);

module.exports = router;
