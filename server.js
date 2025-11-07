const dotenv = require("dotenv");
dotenv.config();
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const logger = require("morgan");
const cors = require("cors");
const petRouter = require("./controllers/pets.js")

app.use(cors());

const PORT = 3000 || process.env.PORT

mongoose.connect(process.env.MONGODB_URI);

mongoose.connection.on("connected", () => {
  console.log(`Connected to MongoDB ${mongoose.connection.name}.`);
});

app.use(express.json());
app.use(logger("dev"));

// Add the petRouter to the `/pets` route
app.use('/pets', petRouter);

app.listen(PORT, () => {
  console.log(`The express app is ready on ${PORT}`);
});
