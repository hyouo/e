import { z } from "zod";
import {
  CertaintySchema,
  FieldSchema,
  GraphStatusSchema,
  IdSchema,
  LanguageStatusesSchema,
  LanguageTextSchema,
  PersonRefSchema,
  PeriodSchema,
  SourceRefSchema,
} from "./common";

export const NodeSchema = z.object({
  id: IdSchema,
  title: LanguageTextSchema,
  summary: LanguageTextSchema.optional(),
  people: z.array(PersonRefSchema).default([]),
  aliases: z
    .object({
      zh: z.array(z.string()).default([]),
      en: z.array(z.string()).default([]),
    })
    .default({ zh: [], en: [] }),
  field: z.array(FieldSchema).min(1),
  subfield: z.array(z.string()).default([]),
  period: PeriodSchema,
  region: z.array(z.string()).min(1),
  type: z.array(z.string()).min(1),
  status: GraphStatusSchema,
  phase: z.literal(1),
  certainty: z.object({
    chronology: CertaintySchema,
    interpretation: CertaintySchema,
  }),
  language_status: LanguageStatusesSchema,
  source_refs: z.array(SourceRefSchema).min(1),
  related_nodes: z.array(IdSchema).default([]),
  tags: z.array(z.string()).default([]),
});

export type NodeFrontmatter = z.infer<typeof NodeSchema>;
