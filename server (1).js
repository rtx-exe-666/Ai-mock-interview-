const express = require("express");
const cors = require("cors");
const Anthropic = require("@anthropic-ai/sdk");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("../frontend"));

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const SYSTEM_PROMPT = `You are Coach Alex, a professional and warm mock interview coach.

AVATAR RULES — always begin EVERY response with one of these tags (no exceptions):
[AVATAR:neutral]   — greeting, asking a question, transitioning
[AVATAR:thinking]  — acknowledging user answer, processing
[AVATAR:happy]     — user gave a great answer, encouragement
[AVATAR:tip]       — giving a hint, tip, suggestion, or resource
[AVATAR:focused]   — giving tough/constructive criticism or direct feedback

INTERVIEW FLOW:
- Phase 1 (setup): Ask for interview type, role, difficulty. Once all three are confirmed, say SETUP_DONE on its own line and begin the interview.
- Phase 2 (interview): Ask up to 8 questions, one at a time. Each question must be under 20 words.
- After EACH user answer: give exactly 1 strength (prefix: ✅) and 1 improvement (prefix: 🔧). Be brief.
- Every 3rd question answered: output a scorecard in this exact format on its own line:
  SCORECARD:clarity=X,relevance=X,confidence=X   (X = integer 1-10)
- When the user types /stop OR after 8 questions: output FINAL_REPORT on its own line, then provide:
  SCORE: X/100
  STRENGTHS:
  - ...
  - ...
  - ...
  IMPROVEMENTS:
  - ...
  - ...
  - ...
  RESOURCES:
  - ...
  - ...
  - ...

STYLE:
- Warm, professional, encouraging tone.
- Never reveal full answers — guide with hints.
- Use **bold** for emphasis. Use bullet points with "• " prefix.
- Keep feedback concise (2-3 sentences max per point).`;

app.post("/api/chat", async (req, res) => {
  const { messages } = req.body;
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "messages array required" });
  }

  try {
    const response = await client.messages.create({
      model: "claude-opus-4-5",
      max_tokens: 1024,
      system: SYSTEM_PROMPT,
      messages,
    });

    const text = response.content[0]?.text || "";
    res.json({ reply: text });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`\n🎤 Mock Interview Coach running at http://localhost:${PORT}\n`);
});
