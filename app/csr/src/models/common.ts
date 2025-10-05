import { z } from "zod";

export const MetadataPagination = z.object({
  page: z.number(),
  limit: z.number(),
  total: z.number(),
  total_page: z.number(),
});

export type IMetadataPagination = z.infer<typeof MetadataPagination>;
