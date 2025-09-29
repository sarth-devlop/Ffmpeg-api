import express from "express";
import { exec } from "child_process";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
app.use(express.json());

// current directory for saving output
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// test route
app.get("/", (req, res) => {
  res.send("✅ FFmpeg API is running!");
});

// video processing route
app.post("/render", (req, res) => {
  const { inputUrl, outputName } = req.body;

  if (!inputUrl || !outputName) {
    return res.status(400).send("❌ Missing inputUrl or outputName");
  }

  const outputPath = path.join(__dirname, `${outputName}.mp4`);

  // Example command: scale to 720p
  const command = `ffmpeg -i "${inputUrl}" -vf "scale=1280:720" -y "${outputPath}"`;

  exec(command, (err) => {
    if (err) {
      console.error(err);
      return res.status(500).send("❌ Error processing video");
    }
    res.json({ message: "✅ Video processed!", file: outputPath });
  });
});

app.listen(3000, () => console.log("🚀 FFmpeg API running on port 3000"));
