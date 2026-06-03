const express = require("express");
const cors = require("cors");

const app = express();

require("./config/db");



const requestRoutes = require("./routes/request");


app.use(cors());
app.use(express.json());


app.use("/api", requestRoutes);


app.get("/", (req, res) => {
  res.send("Server running");
});


app.listen(5000, () => {
  console.log("🚀 Server running on port 5000");
});