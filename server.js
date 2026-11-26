// Smart AI Studio V15 backend. Keep API keys in server environment variables only.
const express = require("express");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const API_KEY = process.env.OPENAI_API_KEY;
const MODEL = process.env.OPENAI_IMAGE_MODEL || "gpt-image-2.6-flare";

app.disable("x-powered-by");
app.use(helmet({ contentSecurityPolicy: false }));
app.use(express.json({ limit: "1mb" }));
app.use(express.static(path.join(__dirname, "public"), { extensions: ["html"] }));

app.get("/api/health", (_req, res) => res.json({ ok: true, service: "Smart AI Studio" }));

const imageLimiter = rateLimit({
  windowMs: 60 * 1000, limit: 3, standardHeaders: "draft-8", legacyHeaders: false,
  message: { error: "Too many image requests. Please wait one minute and try again." }
});

app.post("/api/generate-image", imageLimiter, async (req, res) => {
  try {
    if (!API_KEY) return res.status(503).json({ error: "Image generation is not configured on this server yet." });
    const prompt = typeof req.body.prompt === "string" ? req.body.prompt.trim() : "";
    const allowedSizes = ["1024x1024", "1536x1024", "1024x1536"];
    const size = allowedSizes.includes(req.body.size) ? req.body.size : "1024x1024";
    if (!prompt) return res.status(400).json({ error: "Please enter an image description." });
    if (prompt.length > 3000) return res.status(400).json({ error: "Prompt is too long." });

    const response = await fetch("https://api.openai.com/v1/images/generations", {
      method: "POST",
      headers: { "Authorization": `Bearer ${API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ model: MODEL, prompt, size, n: 1, output_format: "png" })
    });
    const result = await response.json();
    if (!response.ok) {
      const message = result?.error?.message || `Image service returned ${response.status}`;
      return res.status(response.status >= 500 ? 502 : response.status).json({ error: message });
    }
    const image = result?.data?.[0]?.b64_json;
    if (!image) return res.status(502).json({ error: "No image data was returned." });
    return res.json({ image: `data:image/png;base64,${image}` });
  } catch (error) {
    console.error("Image generation error:", error.message);
    return res.status(500).json({ error: "Server error. Please try again later." });
  }
});

app.listen(PORT, () => console.log(`Smart AI Studio listening on port ${PORT}`));
