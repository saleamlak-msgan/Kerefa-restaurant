import { authRouter } from "./auth-router";
import { menuRouter } from "./menu-router";
import { messageRouter } from "./message-router";
import { createRouter, publicQuery } from "./middleware";

export const appRouter = createRouter({
  ping: publicQuery.query(() => ({ ok: true, ts: Date.now() })),
  auth: authRouter,
  menu: menuRouter,
  message: messageRouter,
});

export type AppRouter = typeof appRouter;
