import express from "express";

const app = express();

app.get("/", (req, res) => {
    res.send("Hello, Supreme Tour!");
});

export default app;
