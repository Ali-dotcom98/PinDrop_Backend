require("dotenv").config();
const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors({ origin: "http://localhost:5173", credentials: true }));

app.get("/", (req, res) => {
    res.send("Hello")
})

app.get("/api/image", async (req, res) => {
    const { place } = req.query;
    if (!place) return res.status(400).json({ error: "Missing 'place'" });

    try {
        const response = await axios.get(`https://api.unsplash.com/search/photos`, {
            params: {
                query: place,
                per_page: 1,
                client_id: process.env.UNSPLASH_ACCESS_KEY,
            },
        });

        const result = response.data.results[0];
        if (!result) return res.status(404).json({ error: "No image found" });

        return res.json({
            imageUrl: result.urls.regular,
            alt: result.alt_description || place,
        });
    } catch (err) {
        console.error(err.message);
        return res.status(500).json({ error: "Failed to fetch image" });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));