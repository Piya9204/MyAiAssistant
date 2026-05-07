const mongoose = require("mongoose");

/**
 * Memory Schema
 *
 * Represents long-term, structured memories about a user.
 * This is the foundation for:
 * - user profile details
 * - relationships (people they mention)
 * - daily events (what happened in their day)
 * - preferences (likes/dislikes, habits)
 * - other important facts
 */
const memorySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    type: {
      type: String,
      enum: ["user_profile", "relationship", "daily_event", "preference", "other"],
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    content: {
      type: String,
      required: true,
      trim: true,
    },
    importanceScore: {
      type: Number,
      default: 0.5,
      min: 0,
      max: 1,
    },
    tags: {
      type: [String],
      default: [],
    },
    /**
     * Optional link back to the original message/conversation
     * where this memory was first extracted.
     * You can wire this up later when you add a chat history model.
     */
    sourceMessageId: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Memory", memorySchema);

