const Memory = require("../models/Memory");

// Simple keyword lists to decide if a message is important enough to store
const EMOTION_KEYWORDS = ["sad", "happy", "lonely", "anxious", "depressed", "excited", "angry"];
const EVENT_KEYWORDS = ["today", "yesterday", "college", "school", "office", "work", "met", "meeting", "went", "slipped"];
const RELATIONSHIP_KEYWORDS = ["friend", "mom", "dad", "sister", "brother", "manager", "boss"];

function isImportantMessage(text) {
  const lower = text.toLowerCase();
  return (
    EMOTION_KEYWORDS.some((k) => lower.includes(k)) ||
    EVENT_KEYWORDS.some((k) => lower.includes(k)) ||
    RELATIONSHIP_KEYWORDS.some((k) => lower.includes(k)) ||
    text.length > 80
  );
}

// Very simple name extractor, e.g. "my friend Dimple" -> "Dimple"
function extractPossibleNames(text) {
  const names = new Set();
  const friendPattern = /friend\s+([A-Z][a-zA-Z]+)/g;
  let match;
  while ((match = friendPattern.exec(text)) !== null) {
    names.add(match[1]);
  }
  return Array.from(names);
}

async function storeMessageAsMemory(userId, text) {
  if (!isImportantMessage(text)) {
    return null;
  }

  const lower = text.toLowerCase();
  let type = "other";
  if (EVENT_KEYWORDS.some((k) => lower.includes(k))) {
    type = "daily_event";
  } else if (RELATIONSHIP_KEYWORDS.some((k) => lower.includes(k))) {
    type = "relationship";
  }

  const names = extractPossibleNames(text);
  const tags = [];
  names.forEach((name) => tags.push(`person:${name}`));

  if (EMOTION_KEYWORDS.some((k) => lower.includes(k))) {
    tags.push("has_emotion");
  }

  const importanceScore = 0.8;

  const memory = await Memory.create({
    user: userId,
    type,
    title: text.slice(0, 80),
    content: text,
    importanceScore,
    tags,
  });

  return memory;
}

async function recallByName(userId, name) {
  const regex = new RegExp(name, "i");
  const memories = await Memory.find({
    user: userId,
    $or: [{ content: regex }, { tags: { $in: [`person:${name}`] } }],
  })
    .sort({ createdAt: -1 })
    .limit(3);

  if (!memories.length) return null;

  const descriptions = memories.map((m) => m.title);
  return `You told me about ${name} before. For example: ${descriptions.join(
    "; "
  )}.`;
}

async function recallRecentSummary(userId) {
  const memories = await Memory.find({ user: userId })
    .sort({ createdAt: -1 })
    .limit(5);

  if (!memories.length) {
    return "So far you haven't told me much yet. You can share anything about your day, feelings, or people in your life, and I'll remember the important parts.";
  }

  const parts = memories
    .map((m) => m.title)
    .reverse(); // oldest first for a nicer story

  return `From our previous conversations, I remember that: ${parts.join(
    "; "
  )}.`;
}

function buildDefaultSupportiveReply(text) {
  const lower = text.toLowerCase();

  if (lower.includes("hello") || lower.includes("hi")) {
    return "Hello! I'm glad you're here. What's on your mind today?";
  }
  if (lower.includes("sad") || lower.includes("depressed") || lower.includes("lonely")) {
    return "I'm sorry you're feeling this way. It's okay to feel sad or lonely sometimes. Would you like to talk more about what happened? I'm here to listen without judgment.";
  }
  if (lower.includes("goal") || lower.includes("target")) {
    return "It's great that you're thinking about your goals. What specific goal would you like to work on right now?";
  }
  if (lower.includes("routine") || lower.includes("habit")) {
    return "Building good routines and habits is really helpful. Have you checked the Routine tab? We can track your daily habits there.";
  }

  return "I understand. That's an important thing to share. Can you tell me a bit more about how this makes you feel? I'm here to help you work through it.";
}

exports.handleChat = async (req, res) => {
  try {
    const { message } = req.body;
    if (!message || typeof message !== "string") {
      return res.status(400).json({
        success: false,
        message: "message is required",
      });
    }

    const userId = req.user.id;
    const text = message.trim();

    // 1) Store important messages as long-term memory
    let storedMemory = null;
    try {
      storedMemory = await storeMessageAsMemory(userId, text);
    } catch (err) {
      console.error("Failed to store memory:", err.message);
    }

    // 2) Check if user is asking about previous conversations in general
    const lower = text.toLowerCase();
    if (
      lower.includes("previous conversation") ||
      lower.includes("what did i tell you") ||
      lower.includes("what did i say before") ||
      lower.includes("do you remember what i said") ||
      lower.includes("remind me what i told you")
    ) {
      const summary = await recallRecentSummary(userId);
      return res.json({
        success: true,
        reply: summary,
        usedMemory: true,
      });
    }

    // 3) Check if user is asking about a specific person, e.g. "who's Dimple?" / "you know who's Dimple?"
    const whoPattern = /(who(?:'s| is)?|you know who(?:'s| is)?)\s+([A-Z][a-zA-Z]+)/;
    const match = text.match(whoPattern);
    if (match && match[2]) {
      const name = match[2];
      const recall = await recallByName(userId, name);
      if (recall) {
        return res.json({
          success: true,
          reply: recall,
          usedMemory: true,
        });
      }

      return res.json({
        success: true,
        reply: `I don't think you've told me much about ${name} yet. If you'd like me to remember them, you can share who they are and why they're important to you.`,
        usedMemory: false,
      });
    }

    // 4) Default supportive reply (no special memory recall needed)
    const reply = buildDefaultSupportiveReply(text);

    res.json({
      success: true,
      reply,
      storedMemory: !!storedMemory,
    });
  } catch (error) {
    console.error("Chat error:", error);
    res.status(500).json({
      success: false,
      message: "Something went wrong while processing your message.",
      error: error.message,
    });
  }
};

