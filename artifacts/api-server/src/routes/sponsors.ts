import { Router } from "express";
import { db, sponsorsTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router = Router();

router.get("/sponsors", async (_req, res) => {
  const all = await db
    .select()
    .from(sponsorsTable)
    .orderBy(sponsorsTable.createdAt);
  return res.json(all.filter((s) => s.active).map(fmt));
});

router.post("/sponsors", async (req, res) => {
  const { name, url, tagline, logoUrl } = req.body as {
    name?: string;
    url?: string;
    tagline?: string;
    logoUrl?: string;
  };
  if (!name || !url || !tagline) {
    return res.status(400).json({ error: "name, url, and tagline are required" });
  }
  const [sponsor] = await db
    .insert(sponsorsTable)
    .values({ name, url, tagline, logoUrl: logoUrl ?? null })
    .returning();
  return res.status(201).json(fmt(sponsor));
});

router.delete("/sponsors/:id", async (req, res) => {
  const id = Number(req.params.id);
  if (isNaN(id)) return res.status(400).json({ error: "Invalid id" });
  const [deleted] = await db
    .delete(sponsorsTable)
    .where(eq(sponsorsTable.id, id))
    .returning();
  if (!deleted) return res.status(404).json({ error: "Not found" });
  return res.status(204).send();
});

function fmt(s: typeof sponsorsTable.$inferSelect) {
  return {
    id: s.id,
    name: s.name,
    url: s.url,
    tagline: s.tagline,
    logoUrl: s.logoUrl ?? null,
    active: s.active,
    createdAt: s.createdAt.toISOString(),
  };
}

export default router;
