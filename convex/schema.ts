import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  complaints: defineTable({
    code: v.string(),
    description: v.string(),
    submitterName: v.optional(v.string()),
    officerName: v.optional(v.string()),
    officerRank: v.optional(v.string()),
    rankCategory: v.string(), // academy | ia | leadership
    status: v.string(), // pending | in_progress | completed
    result: v.optional(v.string()),
    recipient: v.optional(v.string()),
    createdAt: v.number(),
    updatedAt: v.number(),
    attachments: v.optional(
      v.array(
        v.object({
          storageId: v.id("_storage"),
          name: v.string(),
          type: v.string(),
          size: v.number(),
        })
      )
    ),
    discordMessageId: v.optional(v.string()),
    discordChannelId: v.optional(v.string()),
  })
    .index("by_code", ["code"])
    .index("by_createdAt", ["createdAt"]),
});