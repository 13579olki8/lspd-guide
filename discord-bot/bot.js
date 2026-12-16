require('dotenv').config();
const { Client, GatewayIntentBits, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, ModalBuilder, TextInputBuilder, TextInputStyle } = require('discord.js');
const express = require('express');
const { ConvexHttpClient } = require('convex/browser');

const TOKEN = process.env.DISCORD_TOKEN;
const GUILD_ID = process.env.GUILD_ID;
const CHANNELS = {
  academy: process.env.CHANNEL_ACADEMY,
  ia: process.env.CHANNEL_IA,
  leadership: process.env.CHANNEL_LEADERSHIP,
};
const CONVEX_URL = process.env.CONVEX_URL;
const BOT_SECRET = process.env.BOT_SECRET || '';
const PORT = process.env.PORT || 3000;

const convex = CONVEX_URL ? new ConvexHttpClient(CONVEX_URL) : null;

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

function categoryChannel(cat) {
  if (cat === 'academy') return CHANNELS.academy;
  if (cat === 'leadership') return CHANNELS.leadership;
  return CHANNELS.ia;
}

function statusLabel(s) {
  if (s === 'in_progress') return 'جارٍ المعالجة';
  if (s === 'completed') return 'تم الانتهاء';
  return 'قيد الانتظار';
}

async function fetchComplaint(code) {
  if (!convex) return null;
  return await convex.query('complaints:getComplaintByCode', { code });
}

async function postPanel(complaint) {
  const guild = await client.guilds.fetch(GUILD_ID);
  const channelId = categoryChannel(complaint.rankCategory);
  const channel = await guild.channels.fetch(channelId);
  const embed = new EmbedBuilder()
    .setTitle('شكوى جديدة — ' + complaint.code)
    .setColor(0x3b82f6)
    .addFields(
      { name: 'الوصف', value: (complaint.description || '').slice(0, 1024) || '—', inline: false },
      { name: 'المشتكي', value: complaint.submitterName || 'مجهول', inline: true },
      { name: 'الضابط (المشتكى عليه)', value: complaint.officerName ? (complaint.officerName + ' (' + (complaint.officerRank || '') + ')') : 'غير محدد', inline: true },
      { name: 'التصنيف', value: complaint.rankCategory, inline: true },
      { name: 'الحالة', value: statusLabel(complaint.status), inline: true },
      { name: 'المستلم', value: complaint.recipient || '—', inline: true },
    )
    .setTimestamp(new Date(complaint.createdAt));
  if (complaint.attachments && complaint.attachments.length) {
    const links = complaint.attachments.map((a) => '[' + a.name + '](' + a.url + ')').join('\n');
    embed.addFields({ name: 'المرفقات', value: links.slice(0, 1024), inline: false });
  }
  const row = new ActionRowBuilder().addComponents(
    new ButtonBuilder().setCustomId('claim_' + complaint.code).setLabel('استلام').setStyle(ButtonStyle.Primary),
    new ButtonBuilder().setCustomId('progress_' + complaint.code).setLabel('جارٍ المعالجة').setStyle(ButtonStyle.Secondary),
    new ButtonBuilder().setCustomId('done_' + complaint.code).setLabel('تم الانتهاء').setStyle(ButtonStyle.Success),
  );
  const msg = await channel.send({ embeds: [embed], components: [row] });
  if (convex) {
    try { await convex.mutation('complaints:setDiscordInfo', { code: complaint.code, messageId: msg.id, channelId: channel.id, botSecret: BOT_SECRET }); } catch (e) { console.error(e); }
  }
  return msg;
}

client.on('interactionCreate', async (interaction) => {
  try {
    if (interaction.isButton()) {
      const parts = interaction.customId.split('_');
      const act = parts[0];
      const ccode = parts.slice(1).join('_');
      const complaint = await fetchComplaint(ccode);
      if (!complaint) { await interaction.reply({ content: 'لم أجد الشكوى.', ephemeral: true }); return; }

      if (act === 'claim' || act === 'progress') {
        if (convex) {
          await convex.mutation('complaints:updateComplaintStatus', {
            code: ccode, status: 'in_progress', recipient: interaction.user.tag, botSecret: BOT_SECRET,
          });
        }
        await interaction.reply({ content: 'تم تعيينك مستلماً وتحديث الحالة إلى جارٍ المعالجة.', ephemeral: true });
        // edit original message embed status
        try {
          const guild = await client.guilds.fetch(GUILD_ID);
          const ch = await guild.channels.fetch(complaint.discordChannelId || categoryChannel(complaint.rankCategory));
          const m = await ch.messages.fetch(complaint.discordMessageId);
          const embed = m.embeds[0];
          // rebuild simple: update fields via new embed
          const ne = EmbedBuilder.from(embed).spliceFields(3, 1, { name: 'الحالة', value: 'جارٍ المعالجة', inline: true });
          await m.edit({ embeds: [ne] });
        } catch (e) { console.error('edit err', e); }
      } else if (act === 'done') {
        const modal = new ModalBuilder().setCustomId('result_' + ccode).setTitle('إدخال النتيجة');
        const input = new TextInputBuilder().setCustomId('resultText').setLabel('النتيجة').setStyle(TextInputStyle.Paragraph).setRequired(true);
        modal.addComponents(new ActionRowBuilder().addComponents(input));
        await interaction.showModal(modal);
      }
    } else if (interaction.isModalSubmit()) {
      const parts = interaction.customId.split('_');
      const ccode = parts.slice(1).join('_');
      const result = interaction.fields.getTextInputValue('resultText');
      if (convex) {
        await convex.mutation('complaints:updateComplaintStatus', {
          code: ccode, status: 'completed', result, recipient: interaction.user.tag, botSecret: BOT_SECRET,
        });
      }
      await interaction.reply({ content: 'تم حفظ النتيجة وتحديث الحالة إلى تم الانتهاء.', ephemeral: true });
    }
  } catch (e) {
    console.error(e);
    if (!interaction.replied) {
      try { await interaction.reply({ content: 'حدث خطأ.', ephemeral: true }); } catch (_) {}
    }
  }
});

const app = express();
app.use(express.json());
app.post('/notify', async (req, res) => {
  const { code } = req.body || {};
  if (!code) { res.status(400).json({ ok: false }); return; }
  try {
    const complaint = await fetchComplaint(code);
    if (!complaint) { res.status(404).json({ ok: false }); return; }
    await postPanel(complaint);
    res.json({ ok: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ ok: false, error: String(e) });
  }
});

client.once('ready', () => {
  console.log('Bot ready as', client.user.tag);
  app.listen(PORT, () => console.log('HTTP server on', PORT));
});

client.login(TOKEN).catch((e) => { console.error('login failed', e); process.exit(1); });