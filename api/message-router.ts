import { z } from "zod";
import { createRouter, publicQuery, adminQuery } from "./middleware";
import {
  findAllMessages,
  createMessage,
  deleteMessage,
  countMessages,
  countMessagesToday,
  countMessagesThisWeek,
} from "./queries/messages";

export const messageRouter = createRouter({
  list: publicQuery
    .input(
      z.object({
        limit: z.number().min(1).max(100).default(50),
        offset: z.number().min(0).default(0),
      }).optional()
    )
    .query(({ input }) =>
      findAllMessages(input?.limit, input?.offset),
    ),

  create: publicQuery
    .input(
      z.object({
        name: z.string().min(1, "Name is required").max(100),
        email: z.string().email("Valid email is required"),
        content: z.string().min(1, "Message is required").max(2000),
      }),
    )
    .mutation(({ input }) =>
      createMessage(input),
    ),

  delete: adminQuery
    .input(z.object({ id: z.number().positive() }))
    .mutation(({ input }) =>
      deleteMessage(input.id),
    ),

  stats: adminQuery.query(async () => {
    const [total, today, week] = await Promise.all([
      countMessages(),
      countMessagesToday(),
      countMessagesThisWeek(),
    ]);
    return { total, today, week };
  }),
});
