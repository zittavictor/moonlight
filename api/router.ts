import { authRouter } from "./auth-router";
import { donationRouter } from "./donation-router";
import { createRouter, publicQuery } from "./middleware";

export const appRouter = createRouter({
  ping: publicQuery.query(() => ({ ok: true, ts: Date.now() })),
  auth: authRouter,
  donation: donationRouter,
});

export type AppRouter = typeof appRouter;
