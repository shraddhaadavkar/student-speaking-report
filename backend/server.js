const express = require("express");
const cors = require("cors");
const path = require("path");
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const studentData = require("./data/studentScore.json");

app.get("/api/report", (req,res) => {
    res.json(studentData);
});

app.listen(PORT, () =>{
    console.log(`Server running on http://localhost:${PORT}`);
})