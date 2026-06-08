import { Router } from "express";
import { db, accountsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import {
  ListAccountsQueryParams,
  CreateAccountBody,
  UpdateAccountBody,
  GetAccountParams,
  UpdateAccountParams,
  DeleteAccountParams,
} from "@workspace/api-zod";

const router = Router();

router.get("/accounts", async (req, res) => {
  const query = ListAccountsQueryParams.safeParse(req.query);
  const allAccounts = await db.select().from(accountsTable).orderBy(accountsTable.createdAt);

  if (query.success && query.data.tier) {
    const filtered = allAccounts.filter((a) => a.tier === query.data.tier);
    return res.json(filtered.map(formatAccount));
  }

  return res.json(allAccounts.map(formatAccount));
});

router.post("/accounts", async (req, res) => {
  const body = CreateAccountBody.safeParse(req.body);
  if (!body.success) {
    return res.status(400).json({ error: "Invalid input" });
  }

  const [account] = await db
    .insert(accountsTable)
    .values({
      title: body.data.title,
      description: body.data.description,
      price: String(body.data.price),
      tier: body.data.tier,
      features: body.data.features,
      memberSince: body.data.memberSince,
      imageUrl: body.data.imageUrl,
      imageUrls: body.data.imageUrls ?? [],
      badges: body.data.badges ?? [],
      tag: body.data.tag ?? null,
      tagColor: body.data.tagColor ?? null,
    })
    .returning();

  return res.status(201).json(formatAccount(account));
});

router.get("/accounts/:id", async (req, res) => {
  const params = GetAccountParams.safeParse({ id: Number(req.params.id) });
  if (!params.success) {
    return res.status(400).json({ error: "Invalid id" });
  }

  const [account] = await db
    .select()
    .from(accountsTable)
    .where(eq(accountsTable.id, params.data.id));

  if (!account) {
    return res.status(404).json({ error: "Not found" });
  }

  return res.json(formatAccount(account));
});

router.patch("/accounts/:id", async (req, res) => {
  const params = UpdateAccountParams.safeParse({ id: Number(req.params.id) });
  if (!params.success) {
    return res.status(400).json({ error: "Invalid id" });
  }

  const body = UpdateAccountBody.safeParse(req.body);
  if (!body.success) {
    return res.status(400).json({ error: "Invalid input" });
  }

  const updateData: Record<string, unknown> = {};
  if (body.data.title !== undefined) updateData.title = body.data.title;
  if (body.data.description !== undefined) updateData.description = body.data.description;
  if (body.data.price !== undefined) updateData.price = String(body.data.price);
  if (body.data.tier !== undefined) updateData.tier = body.data.tier;
  if (body.data.features !== undefined) updateData.features = body.data.features;
  if (body.data.sold !== undefined) updateData.sold = body.data.sold;
  if (body.data.memberSince !== undefined) updateData.memberSince = body.data.memberSince;
  if (body.data.imageUrl !== undefined) updateData.imageUrl = body.data.imageUrl;
  if (body.data.imageUrls !== undefined) updateData.imageUrls = body.data.imageUrls;
  if (body.data.badges !== undefined) updateData.badges = body.data.badges;
  if (body.data.tag !== undefined) updateData.tag = body.data.tag;
  if (body.data.tagColor !== undefined) updateData.tagColor = body.data.tagColor;

  const [account] = await db
    .update(accountsTable)
    .set(updateData)
    .where(eq(accountsTable.id, params.data.id))
    .returning();

  if (!account) {
    return res.status(404).json({ error: "Not found" });
  }

  return res.json(formatAccount(account));
});

router.delete("/accounts/:id", async (req, res) => {
  const params = DeleteAccountParams.safeParse({ id: Number(req.params.id) });
  if (!params.success) {
    return res.status(400).json({ error: "Invalid id" });
  }

  const [deleted] = await db
    .delete(accountsTable)
    .where(eq(accountsTable.id, params.data.id))
    .returning();

  if (!deleted) {
    return res.status(404).json({ error: "Not found" });
  }

  return res.status(204).send();
});

function formatAccount(a: typeof accountsTable.$inferSelect) {
  return {
    id: a.id,
    title: a.title,
    description: a.description ?? null,
    price: Number(a.price),
    tier: a.tier,
    features: a.features ?? [],
    sold: a.sold,
    memberSince: a.memberSince ?? null,
    imageUrl: a.imageUrl ?? null,
    imageUrls: a.imageUrls ?? [],
    badges: a.badges ?? [],
    tag: a.tag ?? null,
    tagColor: a.tagColor ?? null,
    createdAt: a.createdAt.toISOString(),
  };
}

export default router;
