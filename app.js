const express = require("express");
const cors = require("cors");
const passport = require("passport");
require("dotenv").config();

const app = express();

app.use(express.json());
app.use(cors());

require("./config/passport")(passport);

app.use(passport.initialize());

app.use("/api/auth", require("./routes/authRoutes"));
// app.use("/api/characters", require("./routes/characterRoutes"));

module.exports = app;