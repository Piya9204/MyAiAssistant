const Memory = require("../models/Memory");

/**
 * Create a new memory for the authenticated user.
 *
 * This is a low-level API:
 * - In the future, your AI/extraction logic will call this
 *   after deciding which parts of a conversation are worth
 *   turning into long-term memory.
 */
exports.createMemory = async (req, res) => {
  try {
    const { type, title, content, importanceScore, tags, sourceMessageId } = req.body;

    if (!type || !title || !content) {
      return res.status(400).json({
        success: false,
        message: "type, title and content are required",
      });
    }

    const memory = await Memory.create({
      user: req.user.id,
      type,
      title,
      content,
      importanceScore: typeof importanceScore === "number" ? importanceScore : undefined,
      tags: Array.isArray(tags) ? tags : [],
      sourceMessageId,
    });

    res.status(201).json({
      success: true,
      message: "Memory created successfully",
      data: memory,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create memory",
      error: error.message,
    });
  }
};

/**
 * Get memories for the authenticated user.
 *
 * Query params (all optional):
 * - type: filter by memory type
 * - limit: max number of memories to return (default 50)
 */
exports.getMemories = async (req, res) => {
  try {
    const { type, limit } = req.query;

    const query = { user: req.user.id };
    if (type) {
      query.type = type;
    }

    const max = Math.min(parseInt(limit, 10) || 50, 200);

    const memories = await Memory.find(query)
      .sort({ createdAt: -1 })
      .limit(max);

    res.json({
      success: true,
      count: memories.length,
      data: memories,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch memories",
      error: error.message,
    });
  }
};

/**
 * Get recent daily events for a date range.
 * This is useful later when you want to ask contextual
 * follow-up questions like "You mentioned Dimple yesterday..."
 *
 * Query params:
 * - from: ISO date string (inclusive)
 * - to: ISO date string (inclusive)
 */
exports.getDailyEvents = async (req, res) => {
  try {
    const { from, to } = req.query;

    const dateFilter = {};
    if (from) {
      dateFilter.$gte = new Date(from);
    }
    if (to) {
      // include entire day
      const end = new Date(to);
      end.setHours(23, 59, 59, 999);
      dateFilter.$lte = end;
    }

    const query = {
      user: req.user.id,
      type: "daily_event",
    };

    if (Object.keys(dateFilter).length > 0) {
      query.createdAt = dateFilter;
    }

    const events = await Memory.find(query).sort({ createdAt: -1 });

    res.json({
      success: true,
      count: events.length,
      data: events,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch daily events",
      error: error.message,
    });
  }
};

