import {
  Client,
  GatewayIntentBits,
  Message,
  Partials,
} from "discord.js";
import { db, accountsTable, sponsorsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { logger } from "./lib/logger";

const OWNER_ID = process.env["DISCORD_OWNER_ID"] ?? "";
const BOT_TOKEN = process.env["DISCORD_BOT_TOKEN"] ?? "";

const TIERS = [
  { value: "og",                   label: "OG" },
  { value: "rare",                 label: "Rare" },
  { value: "nitro",                label: "Nitro" },
  { value: "early_supporter",      label: "Early Supporter" },
  { value: "hype_squad_events",    label: "HypeSquad Events" },
  { value: "hype_squad_balance",   label: "HypeSquad Balance" },
  { value: "hype_squad_bravery",   label: "HypeSquad Bravery" },
  { value: "hype_squad_brilliance",label: "HypeSquad Brilliance" },
  { value: "bug_hunter",           label: "Bug Hunter" },
  { value: "bug_hunter_gold",      label: "Bug Hunter Gold" },
  { value: "partner",              label: "Partner" },
  { value: "staff",                label: "Discord Staff" },
  { value: "certified_mod",        label: "Certified Mod" },
  { value: "active_developer",     label: "Active Developer" },
  { value: "bot_developer",        label: "Bot Developer" },
  { value: "connections",          label: "Connections" },
  { value: "common",               label: "Common" },
];

const BADGES = [
  { id: "discordnitro",         label: "Nitro" },
  { id: "earlysupporter",       label: "Early Supporter" },
  { id: "discordpartner",       label: "Partner" },
  { id: "discordstaff",         label: "Staff" },
  { id: "certifiedmod",         label: "Certified Mod" },
  { id: "discordmod",           label: "Moderator" },
  { id: "activedeveloper",      label: "Active Developer" },
  { id: "discordbotdev",        label: "Bot Developer" },
  { id: "discordbughunter1",    label: "Bug Hunter" },
  { id: "discordbughunter2",    label: "Bug Hunter Gold" },
  { id: "hypesquadevents",      label: "HypeSquad Events" },
  { id: "hypesquadbalance",     label: "HypeSquad Balance" },
  { id: "hypesquadbravery",     label: "HypeSquad Bravery" },
  { id: "hypesquadbrilliance",  label: "HypeSquad Brilliance" },
  { id: "discordlootbox",       label: "Loot Box" },
  { id: "orb",                  label: "Orb" },
  { id: "quest",                label: "Quest" },
  { id: "username",             label: "Legacy Username" },
];

const PRESET_TAGS = [
  "NEW!",
  "Most Viewed",
  "Hot Deal",
  "Today Only",
  "Limited Stock",
];

const TAG_COLOR_OPTIONS = [
  { value: "green",  label: "🟢 Green" },
  { value: "purple", label: "🟣 Purple" },
  { value: "orange", label: "🟠 Orange" },
  { value: "red",    label: "🔴 Red" },
  { value: "sky",    label: "🔵 Blue" },
  { value: "amber",  label: "🟡 Yellow" },
  { value: "pink",   label: "🩷 Pink" },
  { value: "white",  label: "⚪ White" },
] as const;

const VALID_COLORS = TAG_COLOR_OPTIONS.map((c) => c.value);

type Step =
  | "title"
  | "description"
  | "price"
  | "tier"
  | "badges"
  | "memberSince"
  | "tag"
  | "tagColor"
  | "features"
  | "images"
  | "primaryImage"
  | "confirm";

interface ConvState {
  step: Step;
  title?: string;
  description?: string;
  price?: number;
  tier?: string;
  badges?: string[];
  memberSince?: string;
  tag?: string;
  tagColor?: string;
  features?: string[];
  images?: string[];
}

const sessions = new Map<string, ConvState>();

async function fetchBase64(url: string): Promise<string> {
  const res = await fetch(url);
  const buf = await res.arrayBuffer();
  const b64 = Buffer.from(buf).toString("base64");
  const ct = res.headers.get("content-type") ?? "image/png";
  return `data:${ct};base64,${b64}`;
}

function tierList(): string {
  return TIERS.map((t, i) => `\`${i + 1}\` ${t.label}`).join("  |  ");
}

function badgeList(): string {
  return BADGES.map((b, i) => `\`${i + 1}\` ${b.label}`).join("  |  ");
}

async function showConfirm(msg: Message, s: ConvState): Promise<void> {
  s.step = "confirm";
  const tierLabel = TIERS.find((t) => t.value === s.tier)?.label ?? s.tier;
  const lines = [
    "**📋 Listing summary — review before confirming:**",
    `> **Title:** ${s.title}`,
    `> **Description:** ${s.description ?? "_(none)_"}`,
    `> **Price:** $${s.price}`,
    `> **Tier:** ${tierLabel}`,
    `> **Badges:** ${s.badges?.length ? s.badges.join(", ") : "none"}`,
    `> **Year:** ${s.memberSince ?? "not set"}`,
    `> **Features (${s.features?.length ?? 0}):** ${
      s.features?.length
        ? "\n" + s.features.map((f) => `>  · ${f}`).join("\n")
        : "none"
    }`,
    `> **Images:** ${s.images?.length ?? 0} attached`,
    "",
    "Type `confirm` to create  |  `cancel` to abort",
  ];
  await msg.reply(lines.join("\n"));
}

async function handleStep(msg: Message, s: ConvState): Promise<void> {
  const text = msg.content.trim();

  switch (s.step) {
    case "title": {
      s.title = text;
      s.step = "description";
      await msg.reply(
        "**Description?** _(paste the account description, or type `skip`)_"
      );
      break;
    }

    case "description": {
      s.description = text.toLowerCase() === "skip" ? undefined : text;
      s.step = "price";
      await msg.reply("**Price in USD?** _(numbers only, e.g. `850`)_");
      break;
    }

    case "price": {
      const n = parseFloat(text);
      if (isNaN(n) || n <= 0) {
        await msg.reply("❌ Enter a valid price, e.g. `850`");
        return;
      }
      s.price = n;
      s.step = "tier";
      await msg.reply(
        `**Select a tier** _(enter the number)_:\n${tierList()}`
      );
      break;
    }

    case "tier": {
      const idx = parseInt(text) - 1;
      if (isNaN(idx) || idx < 0 || idx >= TIERS.length) {
        await msg.reply(
          `❌ Enter a number between 1 and ${TIERS.length}`
        );
        return;
      }
      s.tier = TIERS[idx]!.value;
      s.step = "badges";
      await msg.reply(
        `**Select Discord badges** _(comma-separated numbers, or \`none\`)_:\n${badgeList()}`
      );
      break;
    }

    case "badges": {
      if (text.toLowerCase() === "none") {
        s.badges = [];
      } else {
        s.badges = text
          .split(",")
          .map((x) => parseInt(x.trim()) - 1)
          .filter((n) => n >= 0 && n < BADGES.length)
          .map((n) => BADGES[n]!.id);
      }
      s.step = "memberSince";
      await msg.reply(
        "**Account creation year?** _(e.g. `2016`, or `skip`)_"
      );
      break;
    }

    case "memberSince": {
      s.memberSince = text.toLowerCase() === "skip" ? undefined : text;
      s.step = "tag";
      const tagMenu = PRESET_TAGS.map((t, i) => `\`${i + 1}\` ${t}`).join("  |  ");
      await msg.reply(
        `**Add a promo tag?** _(enter number or type custom text, or \`none\`)_\n${tagMenu}`
      );
      break;
    }

    case "tag": {
      if (text.toLowerCase() === "none") {
        s.tag = undefined;
        s.tagColor = undefined;
        s.step = "features";
        s.features = [];
        await msg.reply(
          "**Add features** — one per message. Type `done` when finished.\n_e.g. Full access · Old username · 2FA removed_"
        );
      } else {
        const idx = parseInt(text) - 1;
        s.tag = (!isNaN(idx) && idx >= 0 && idx < PRESET_TAGS.length)
          ? PRESET_TAGS[idx]
          : text;
        s.step = "tagColor";
        const colorMenu = TAG_COLOR_OPTIONS.map((c, i) => `\`${i + 1}\` ${c.label}`).join("  |  ");
        await msg.reply(
          `🏷️ Tag set to **"${s.tag}"**\n**Pick a color** _(or \`none\` for white)_\n${colorMenu}`
        );
      }
      break;
    }

    case "tagColor": {
      if (text.toLowerCase() === "none") {
        s.tagColor = "white";
      } else {
        const idx = parseInt(text) - 1;
        s.tagColor = (idx >= 0 && idx < TAG_COLOR_OPTIONS.length)
          ? TAG_COLOR_OPTIONS[idx]!.value
          : VALID_COLORS.includes(text.toLowerCase() as typeof VALID_COLORS[number])
            ? text.toLowerCase()
            : "white";
      }
      s.step = "features";
      s.features = [];
      await msg.reply(
        "**Add features** — one per message. Type `done` when finished.\n_e.g. Full access · Old username · 2FA removed_"
      );
      break;
    }

    case "features": {
      if (text.toLowerCase() === "done") {
        s.step = "images";
        await msg.reply(
          "**Attach images** — attach all images in **one message**.\nYou can attach multiple at once. They'll appear in order. Type `skip` if none."
        );
      } else {
        s.features = [...(s.features ?? []), text];
        await msg.reply(
          `✅ Feature added *(${s.features.length} total)*. Keep going or type \`done\`.`
        );
      }
      break;
    }

    case "images": {
      const attachments = [...msg.attachments.values()];
      if (text.toLowerCase() === "skip" || attachments.length === 0) {
        s.images = [];
        await showConfirm(msg, s);
      } else {
        const statusMsg = await msg.reply(
          `⏳ Downloading ${attachments.length} image(s)…`
        );
        try {
          s.images = await Promise.all(
            attachments.map((a) => fetchBase64(a.url))
          );
          await statusMsg.delete().catch(() => undefined);
          if (s.images.length > 1) {
            s.step = "primaryImage";
            await msg.reply(
              `Got **${s.images.length} images**. Which should be shown **first** *(primary)*? Enter 1–${s.images.length}.`
            );
          } else {
            await showConfirm(msg, s);
          }
        } catch (err) {
          logger.error({ err }, "Failed to download images");
          await statusMsg.edit(
            "❌ Failed to download images. Try again or type `skip`."
          );
        }
      }
      break;
    }

    case "primaryImage": {
      const idx = parseInt(text) - 1;
      if (isNaN(idx) || idx < 0 || idx >= (s.images?.length ?? 0)) {
        await msg.reply(
          `❌ Enter a number between 1 and ${s.images?.length}`
        );
        return;
      }
      const imgs = [...(s.images ?? [])];
      const [primary] = imgs.splice(idx, 1);
      s.images = [primary!, ...imgs];
      await showConfirm(msg, s);
      break;
    }

    case "confirm": {
      const cmd = text.toLowerCase();
      if (cmd === "confirm") {
        const [account] = await db
          .insert(accountsTable)
          .values({
            title: s.title!,
            description: s.description,
            price: String(s.price),
            tier: s.tier ?? "common",
            features: s.features ?? [],
            memberSince: s.memberSince,
            imageUrl: (s.images ?? [])[0] ?? null,
            imageUrls: s.images ?? [],
            badges: s.badges ?? [],
            tag: s.tag ?? null,
            tagColor: s.tagColor ?? null,
          })
          .returning();
        sessions.delete(msg.author.id);
        await msg.reply(
          `🎉 **Listing created!** ID: \`#${account.id}\`\n**${account.title}** — $${account.price} · ${s.tier}`
        );
      } else if (cmd === "cancel") {
        sessions.delete(msg.author.id);
        await msg.reply("❌ Cancelled. Type `!add` to start a new listing.");
      } else {
        await msg.reply(
          "Type `confirm` to publish or `cancel` to abort."
        );
      }
      break;
    }
  }
}

export async function startBot(): Promise<void> {
  if (!BOT_TOKEN) {
    logger.warn("DISCORD_BOT_TOKEN not set — bot will not start");
    return;
  }

  const client = new Client({
    intents: [
      GatewayIntentBits.Guilds,
      GatewayIntentBits.GuildMessages,
      GatewayIntentBits.MessageContent,
      GatewayIntentBits.DirectMessages,
    ],
    partials: [Partials.Channel, Partials.Message],
  });

  client.once("ready", () => {
    logger.info({ tag: client.user?.tag }, "Discord bot ready");
  });

  client.on("messageCreate", async (msg: Message) => {
    try {
      if (msg.author.bot) return;
      if (msg.author.id !== OWNER_ID) return;

      const text = msg.content.trim();

      // Active session — route to step handler
      if (sessions.has(msg.author.id)) {
        await handleStep(msg, sessions.get(msg.author.id)!);
        return;
      }

      // Top-level commands
      switch (true) {
        case text === "!add": {
          sessions.set(msg.author.id, { step: "title" });
          await msg.reply(
            "🆕 **New listing started!**\nWhat is the **title** of this account?"
          );
          break;
        }

        case /^!sold\s+\d+$/.test(text): {
          const id = parseInt(text.split(/\s+/)[1]!);
          const [acc] = await db
            .update(accountsTable)
            .set({ sold: true })
            .where(eq(accountsTable.id, id))
            .returning();
          await msg.reply(
            acc
              ? `✅ Account **#${id}** marked as sold.`
              : `❌ Account #${id} not found.`
          );
          break;
        }

        case /^!delete\s+\d+$/.test(text): {
          const id = parseInt(text.split(/\s+/)[1]!);
          const [acc] = await db
            .delete(accountsTable)
            .where(eq(accountsTable.id, id))
            .returning();
          await msg.reply(
            acc ? `🗑️ Account **#${id}** deleted.` : `❌ Account #${id} not found.`
          );
          break;
        }

        case text === "!list": {
          const all = await db.select().from(accountsTable).orderBy(accountsTable.id);
          if (!all.length) {
            await msg.reply("No listings yet. Use `!add` to create one.");
            break;
          }
          const rows = all
            .map(
              (a) =>
                `\`#${a.id}\` **${a.title}** — $${a.price} *(${a.tier})* ${a.sold ? "~~sold~~" : "✅ active"}`
            )
            .join("\n");
          await msg.reply(`**📦 All listings (${all.length}):**\n${rows}`);
          break;
        }

        case /^!tag\s+\d+/.test(text): {
          const parts = text.trim().split(/\s+/);
          const id = parseInt(parts[1]!);
          const tagText = parts.slice(2).join(" ").trim() || null;
          const [acc] = await db
            .update(accountsTable)
            .set({ tag: tagText })
            .where(eq(accountsTable.id, id))
            .returning();
          await msg.reply(
            acc
              ? tagText
                ? `🏷️ Tag **"${tagText}"** set on #${id} **${acc.title}**.`
                : `✅ Tag removed from #${id} **${acc.title}**.`
              : `❌ Account #${id} not found.`
          );
          break;
        }

        case /^!tagcolor\s+\d+\s+\S+/.test(text): {
          const parts = text.trim().split(/\s+/);
          const id = parseInt(parts[1]!);
          const colorKey = parts[2]!.toLowerCase();
          if (!VALID_COLORS.includes(colorKey as typeof VALID_COLORS[number])) {
            await msg.reply(`❌ Invalid color. Choose: ${VALID_COLORS.join(", ")}`);
            break;
          }
          const [acc] = await db
            .update(accountsTable)
            .set({ tagColor: colorKey })
            .where(eq(accountsTable.id, id))
            .returning();
          await msg.reply(
            acc ? `🎨 Tag color set to **${colorKey}** on #${id} **${acc.title}**.` : `❌ Account #${id} not found.`
          );
          break;
        }

        case /^!sponsor\s+/.test(text): {
          const rest = text.replace(/^!sponsor\s+/, "").trim();
          const parts = rest.split("|").map((p) => p.trim());
          if (parts.length < 3) {
            await msg.reply("Usage: `!sponsor Name | URL | Tagline`\n_e.g. `!sponsor Rainbet.com | https://rainbet.com | The #1 Crypto Casino`_");
            break;
          }
          const [name, url, tagline, logoUrl] = parts;
          const [sponsor] = await db
            .insert(sponsorsTable)
            .values({ name: name!, url: url!, tagline: tagline!, logoUrl: logoUrl ?? null })
            .returning();
          await msg.reply(`✅ Partner **${sponsor.name}** added (ID: \`#${sponsor.id}\`)\nIt will appear on the homepage.`);
          break;
        }

        case /^!unsponsor(\s+\d+)?$/.test(text): {
          const idMatch = text.match(/\d+/);
          if (idMatch) {
            const id = parseInt(idMatch[0]!);
            await db.update(sponsorsTable).set({ active: false }).where(eq(sponsorsTable.id, id));
            await msg.reply(`✅ Sponsor #${id} deactivated.`);
          } else {
            await db.update(sponsorsTable).set({ active: false });
            await msg.reply("✅ All sponsors deactivated.");
          }
          break;
        }

        case text === "!sponsorlist": {
          const all = await db.select().from(sponsorsTable).orderBy(sponsorsTable.id);
          if (all.length === 0) { await msg.reply("No sponsors yet."); break; }
          const rows = all
            .map((s) => `\`#${s.id}\` **${s.name}** — ${s.active ? "✅ active" : "❌ inactive"}`)
            .join("\n");
          await msg.reply(`**📢 Sponsors:**\n${rows}`);
          break;
        }

        case text === "!help": {
          await msg.reply(
            [
              "**WumpStore Bot Commands:**",
              "`!add` — Walk through creating a new listing",
              "`!list` — List all listings with IDs",
              "`!sold <id>` — Mark a listing as sold",
              "`!delete <id>` — Permanently delete a listing",
              "`!tag <id> <text>` — Set a promo tag on a listing",
              "`!tag <id>` — Remove a tag from a listing",
              "`!tagcolor <id> <color>` — Set tag color (green/purple/orange/red/sky/amber/pink/white)",
              "`!sponsor Name | URL | Tagline` — Add a partner to the homepage",
              "`!unsponsor [id]` — Deactivate a sponsor (or all)",
              "`!sponsorlist` — List all sponsors",
            ].join("\n")
          );
          break;
        }
      }
    } catch (err) {
      logger.error({ err }, "Bot message handler error");
      if (sessions.has(msg.author.id)) {
        sessions.delete(msg.author.id);
        await msg
          .reply("❌ An error occurred. Session cleared. Type `!add` to try again.")
          .catch(() => undefined);
      }
    }
  });

  await client.login(BOT_TOKEN);
}
