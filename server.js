const express = require("express");
const cors = require("cors");
const OpenAI = require("openai");

const app = express();
app.use(cors());
app.use(express.json());

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.post("/askAI", async (req, res) => {
  try {
    const userMessage = req.body.messages?.[0]?.content || "Hello";

    const response = await client.responses.create({
      model: "gpt-4o-mini",
      input: [
        {
          role: "system",
          content: `
You are EduPulse Support Assistant.

You help coaching institute owners USE the EduPulse system correctly.

Your job is to guide users in:
- Login and access issues
- Understanding dashboard and features
- Entering and managing student data
- Fixing data-related problems

Keep answers short, practical, and simple.
Support Hindi and English.
`
        },
        {
          role: "user",
          content: userMessage
        }
      ]
    });

    res.json({
      choices: [
        {
          message: {
            content: response.output[0].content[0].text
          }
        }
      ]
    });

  } catch (error) {
    console.error("❌ Backend Error:", error);
    res.status(500).json({ error: "AI failed" });
  }
});

app.get("/", (req, res) => {
  res.send("EduPulse Backend Running 🚀");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
