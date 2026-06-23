require("dotenv").config();

const express = require("express");
const http = require("http");
const cors = require("cors");
const morgan = require("morgan");
const helmet = require("helmet");
const mongoose = require("mongoose");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);

/* ======================================
   SOCKET.IO
====================================== */

const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

global.io = io;

io.on("connection", (socket) => {
  console.log(`Socket Connected: ${socket.id}`);

  socket.on("disconnect", () => {
    console.log(`Socket Disconnected: ${socket.id}`);
  });
});

/* ======================================
   MIDDLEWARES
====================================== */

app.use(cors());

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use(morgan("dev"));

app.use(helmet());

/* ======================================
   DATABASE CONNECTION
====================================== */

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected");
  })
  .catch((err) => {
    console.log("MongoDB Error:", err.message);
  });

/* ======================================
   ROUTES
====================================== */




/* ======================================
   ERROR HANDLER
====================================== */

app.use((err, req, res, next) => {
  console.error(err);

  res.status(500).json({
    success: false,
    message: err.message || "Server Error"
  });
});

/* ======================================
   SERVER
====================================== */

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(
    `RapidAid Server Running On Port ${PORT}`
  );
});