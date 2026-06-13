import { z } from "zod";
import { createRouter, publicQuery } from "./middleware";
import { findAllMenuItems, findMenuItemById } from "./queries/menu";

export const menuRouter = createRouter({
  list: publicQuery
    .input(
      z.object({
        category: z.string().optional(),
      }).optional()
    )
    .query(({ input }) =>
      findAllMenuItems(input?.category),
    ),

  getById: publicQuery
    .input(z.object({ id: z.number().positive() }))
    .query(({ input }) =>
      findMenuItemById(input.id),
    ),
});
