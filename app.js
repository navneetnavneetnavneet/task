const express = require("express");
const app = express();
const morgan = require("morgan");

const userRouter = require("./routes/auth.routes");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(morgan("dev"));

app.use("/api/users/", userRouter);

module.exports = app;
