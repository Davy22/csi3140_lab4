// Express server setup 
const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("public"));

//Items i want to retrieve
const regirstations = [];
const events = [];


app.get("/api/", function (req, res) {
 res.json({ message: "Lab 4 API is running" });
});

app.get("/api/schedule", function(req, res){
    res.json(events);
});

app.get("/api/registration", function(req, res){
    res.json(regirstations);
});

app.listen(PORT, function () {
 console.log(`Server running on http://localhost:${PORT}`);
});