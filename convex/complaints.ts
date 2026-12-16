import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const generateUploadUrl = mutation({
  args: {},
  handler: async (ctx) => {
    return await ctx.storage.generateUploadUrl();
  },
});

export const submitComplaint = mutation({
  args: {
    description: v.string(),
    submitterName: v.optional(v.string()),
    officerName: v.optional(v.string()),
    officerRank: v.optional(v.string()),
    rankCategory: v.string(),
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
  },
  handler: async (ctx, args) => {
    const now = Date.now();
    const code = "CMP-" + Math.random().toString(36).slice(2, 8).toUpperCase();
    const id = await ctx.db.insert("complaints", {
      code,
      description: args.description,
      submitterName: args.submitterName,
      officerName: args.officerName,
      officerRank: args.officerRank,
      rankCategory: args.rankCategory,
      status: "pending",
      createdAt: now,
      updatedAt: now,
      attachments: args.attachments,
    });
    return { code, complaintId: id };
  },
});

export const getComplaintByCode = query({
  args: { code: v.string() },
  handler: async (ctx, args) => {
    const c = await ctx.db
      .query("complaints")
      .withIndex("by_code", (q) => q.eq("code", args.code))
      .first();
    if (!c) return null;
    const withUrls = async (att) => {
      if (!att) return att;
      return Promise.all(
        att.map(async (a) => ({
          ...a,
          url: (await ctx.storage.getUrl(a.storageId)) ?? "",
        }))
      );
    };
    return {
      code: c.code,
      description: c.description,
      submitterName: c.submitterName,
      officerName: c.officerName,
      officerRank: c.officerRank,
      rankCategory: c.rankCategory,
      status: c.status,
      result: c.result,
      recipient: c.recipient,
      createdAt: c.createdAt,
      updatedAt: c.updatedAt,
      attachments: await withUrls(c.attachments),
    };
  },
});

export const updateComplaintStatus = mutation({
  args: {
    code: v.string(),
    status: v.string(),
    result: v.optional(v.string()),
    recipient: v.optional(v.string()),
    botSecret: v.string(),
  },
  handler: async (ctx, args) => {
    if (args.botSecret !== process.env.BOT_SECRET) {
      throw new Error("unauthorized");
    }
    const c = await ctx.db
      .query("complaints")
      .withIndex("by_code", (q) => q.eq("code", args.code))
      .first();
    if (!c) return { ok: false };
    await ctx.db.patch(c._id, {
      status: args.status,
      result: args.result ?? c.result,
      recipient: args.recipient ?? c.recipient,
      updatedAt: Date.now(),
    });
    return { ok: true };
  },
});

export const setDiscordInfo = mutation({
  args: {
    code: v.string(),
    messageId: v.string(),
    channelId: v.string(),
    botSecret: v.string(),
  },
  handler: async (ctx, args) => {
    if (args.botSecret !== process.env.BOT_SECRET) {
      throw new Error("unauthorized");
    }
    const c = await ctx.db
      .query("complaints")
      .withIndex("by_code", (q) => q.eq("code", args.code))
      .first();
    if (!c) return { ok: false };
    await ctx.db.patch(c._id, {
      discordMessageId: args.messageId,
      discordChannelId: args.channelId,
      updatedAt: Date.now(),
    });
    return { ok: true };
  },
});