import { z } from "zod";
import { FieldSchema, LanguageTextSchema, SourceIdSchema, StatusValueSchema } from "./common";

export const SourceNoteSchema = z.object({
  id: SourceIdSchema,
  type: z.enum([
    "primary_source",
    "edition",
    "translation",
    "monograph",
    "textbook",
    "article",
    "reference",
    "encyclopedia",
    "dataset",
    "web_lead",
  ]),
  title: LanguageTextSchema,
  field: z.array(FieldSchema).min(1),
  period: z.array(z.string()).min(1),
  status: StatusValueSchema,
  citation: z
    .object({
      author: z.string().default(""),
      year: z.union([z.string(), z.number()]).default(""),
      title: z.string().default(""),
    })
    .default({ author: "", year: "", title: "" }),
  homepage: z.string().url().optional(),
  license: z.string().min(1).optional(),
});

export type SourceNoteFrontmatter = z.infer<typeof SourceNoteSchema>;
