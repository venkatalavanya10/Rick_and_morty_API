const express = require("express");

const router = express.Router();

router.get("/", (req, res) => {
  res.json({
    message: "Character Route Working"
  });
});

module.exports = router;