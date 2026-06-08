import { Router } from "express";
import { db, accountsTable } from "@workspace/db";
import { eq, count } from "drizzle-orm";

const router = Router();

router.get("/stats", async (req, res) => {
  const [total] = await db.select({ count: count() }).from(accountsTable);
  const [available] = await db
    .select({ count: count() })
    .from(accountsTable)
    .where(eq(accountsTable.sold, false));

  return res.json({
    totalBuyers: 130842,
    rating: 4.9,
    totalAccounts: Number(total?.count ?? 0),
    availableAccounts: Number(available?.count ?? 0),
  });
});

export default router;
