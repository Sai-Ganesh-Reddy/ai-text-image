require("dotenv").config();
const express = require("express");
const cors = require("cors");
const fetch = require("node-fetch");


const app = express();
app.use(cors());
app.use(express.json());

app.post("/generate", async (req, res) => {
    const prompt = req.body.prompt;

    try {
        const enhancedPrompt = "High quality, detailed image of: " + prompt;

        const response = await fetch(
            "https://api-inference.huggingface.co/models/stabilityai/stable-diffusion-2-1",
            {
                method: "POST",
                headers: {
                    Authorization: "Bearer " + process.env.HF_API_KEY,
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    inputs: enhancedPrompt
                }),
            }
        );

        // 🔴 handle errors
        if (!response.ok) {
            const text = await response.text();
            console.log("HF ERROR FULL:", text);
    return res.status(500).send(text);

            if (text.includes("loading")) {
                return res.status(500).send("Model loading... try again");
            }

            return res.status(500).send(text);
        }

        // ✅ send image directly
        const buffer = await response.arrayBuffer();
        res.set("Content-Type", "image/png");
        res.send(Buffer.from(buffer));

    } catch (err) {
        console.log("SERVER ERROR:", err);
        res.status(500).send("Server error");
    }
});

app.listen(3000, () => console.log("Server running on port 3000"));