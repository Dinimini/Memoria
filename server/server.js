
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import CardModel from "./db/card.model.js";

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

// Middleware
app.use(express.json());

// Connect to MongoDB
mongoose
    .connect(MONGO_URI, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
    })
    .then(() => console.log("MongoDB connected"))
    .catch((err) => console.error(err));

// Routes
app.get("/api/cards/:number", async (req, res) => {
    const cards = await CardModel.find().sort({ created: "desc" });
    return res.json(cards);
});

app.post("/api/card", async (req, res) => {
    const { name, url} = req.body;
    const id = await CardModel.countDocuments();
    const newCard = new CardModel({ name, url, id });
    await newCard.save();
    return res.status(201).json(newCard);
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});