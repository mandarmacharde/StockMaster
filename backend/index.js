import express from "express";
import dotenv from "dotenv";

const app = express();
dotenv.config();

app.use(express.json());
const PORT = 5000;

app.get("/", (req, res) => {
    console.log("GET / - Server is running");
    res.send("Server is running");
});

app.listen(PORT, () => {
    console.log("Server started on port:", PORT);
});
