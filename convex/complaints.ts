import { mutation, query, action } from "./_generated/server";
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
export const fetchOfficers = action({
  args: {},
  handler: async (ctx) => {
    const url =
      "https://docs.google.com/spreadsheets/d/1kH2MmYpBijDVN34A2r1OuL3NvPeAnqYiLgSL-rFiKAE/export?format=csv&gid=632033284";
    const res = await fetch(url);
    const text = await res.text();

    function parseCSV(t) {
      const rows = [];
      let cur = [];
      let cell = "";
      let inQ = false;
      for (let i = 0; i < t.length; i++) {
        const ch = t[i];
        if (inQ) {
          if (ch === '"') {
            if (t[i + 1] === '"') {
              cell += '"';
              i++;
            } else inQ = false;
          } else cell += ch;
        } else {
          if (ch === '"') inQ = true;
          else if (ch === ",") {
            cur.push(cell);
            cell = "";
          } else if (ch === "\n") {
            cur.push(cell);
            rows.push(cur);
            cur = [];
            cell = "";
          } else if (ch === "\r") {
          } else cell += ch;
        }
      }
      if (cell !== "" || cur.length) {
        cur.push(cell);
        rows.push(cur);
      }
      return rows;
    }

    function normalizeRank(h) {
      const low = (h || "").trim().toLowerCase();
      if (low.indexOf("chief") !== -1) return "Police Chief";
      if (low === "high commander") return "High Commander";
      if (low === "colonel") return "Colonel";
      if (low === "major") return "Major";
      if (low === "captain") return "Captain";
      if (low === "first lieutenant") return "First Lieutenant";
      if (low === "lieutenant") return "Lieutenant";
      if (low.indexOf("staff") !== -1 && low.indexOf("serg") !== -1) return "Staff Sergeant";
      if (low.indexOf("first") !== -1 && low.indexOf("serg") !== -1) return "First Sergeant";
      if (low.indexOf("serg") !== -1) return "Sergeant";
      if (low.indexOf("senior") !== -1) return "Senior Officer";
      if (low === "officer iii" || low === "officer 3") return "Officer III";
      if (low === "officer ii" || low === "officer 2") return "Officer II";
      if (low === "officer i" || low === "officer 1") return "Officer I";
      if (low.indexOf("solo cadet") !== -1) return "Solo Cadet";
      if (low.indexOf("cadet") !== -1) return "Cadet";
      return (h || "").trim();
    }

    const RANK_CATEGORY = {
      Cadet: "academy",
      "Solo Cadet": "academy",
      "Officer I": "academy",
      "Officer II": "ia",
      "Officer III": "ia",
      "Senior Officer": "ia",
      Sergeant: "ia",
      "Staff Sergeant": "ia",
      "First Sergeant": "ia",
      Lieutenant: "leadership",
      "First Lieutenant": "leadership",
      Captain: "leadership",
      Major: "leadership",
      Colonel: "leadership",
      "High Commander": "leadership",
      "Police Chief": "leadership",
      "Deputy Police Chief": "leadership",
    };

    const sectionHeaders = [
      "Chiefs", "High Commander", "Colonel", "Major", "Captain", "First Lieutenant",
      "Lieutenant", "Staff Sergent", "Staff Sergeant", "First Seargent", "First Sergeant",
      "Seargent", "Sergeant", "Senior Officer", "Officer III", "Officer II", "Officer I",
      "Solo Cadet", "Cadet",
    ];

    const rows = parseCSV(text);
    let currentRank = "";
    const list = [];
    for (let i = 0; i < rows.length; i++) {
      const r = rows[i];
      if (!r || r.length === 0) continue;
      const first = (r[0] || "").trim();
      const isHeader = sectionHeaders.some((h) => first.toLowerCase() === h.toLowerCase());
      if (isHeader) {
        currentRank = normalizeRank(first);
        continue;
      }
      if (first.toLowerCase() === "callsign" || first.toLowerCase().indexOf("total") === 0) continue;
      if (first === "" && (r[1] || "").trim() === "") continue;
      let name = (r[3] || "").trim();
      if (!name) name = (r[1] || "").trim();
      if (!name) continue;
      name = name.replace(/\s+/g, " ").trim();
      if (!currentRank) continue;
      const rank = currentRank;
      list.push({ name, rank, category: RANK_CATEGORY[rank] || "ia" });
    }
    const seen = {};
    const uniq = [];
    list.forEach((o) => {
      if (!seen[o.name]) {
        seen[o.name] = true;
        uniq.push(o);
      }
    });
    return uniq;
  },
});
