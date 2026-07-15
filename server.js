const express = require("express");

const app = express();

const PORT = 3000;

const studentRoutes = require("./routes/studentRoutes");

app.use(express.json());

app.use("/students", studentRoutes);

app.get("/", (req, res) => {
    res.send("Welcome to Student Management API");
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});