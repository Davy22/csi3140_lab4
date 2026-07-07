const express  = require('express');
const app = express();
const port = 3000;

app.use(express.json());
app.use(express.static("public"));

app.get("/api/status", function (req, res) {
 res.json({ message: "Lab 4 API is running" });
});

app.listen(port, function () {
 console.log(`Server running on http://localhost:${port}`);
});