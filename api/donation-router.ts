import { z } from "zod";
import { createRouter, publicQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { donations } from "@db/schema";

export const donationRouter = createRouter({
  create: publicQuery
    .input(
      z.object({
        fullName: z.string().min(1),
        email: z.string().email(),
        amount: z.string().min(1),
        message: z.string().optional(),
        userId: z.number().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      const result = await db.insert(donations).values({
        userId: input.userId ?? null,
        fullName: input.fullName,
        email: input.email,
        amount: input.amount,
        message: input.message ?? null,
      });
      return { id: Number(result[0].insertId), success: true };
    }),
});
