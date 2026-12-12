import { z } from "zod";
import {
  CertaintySchema,
  GraphStatusSchema,
  IdSchema,
  LanguageStatusesSchema,
  SourceRefSchema,
} from "./common";

export const RelationFamilySchema = z.enum([
  "problem_continuation",
  "problem_dissolution",
  "conceptual_inheritance",
  "conceptual_transfer",
  "methodological_transfer",
  "mathematical_formalization",
  "measurement_practice",
  "instrument_enabled_transition",
  "experimental_correction",
  "representation_shift",
  "failed_path_reaction",
  "theory_displacement",
  "cross_disciplinary_bridge",
  "retrospective_analytical_connection",
]);

export const EdgeSchema = z.object({
  id: z.string().regex(/^edge\.[a-z]+(\.[a-z0-9-]+)+__[a-z]+(\.[a-z0-9-]+)+$/),
  from: IdSchema,
  to: IdSchema,
  direction: z.enum(["forward", "backward", "bidirectional", "retrospective"]),
  period_relation: z.enum([
    "near",
    "medium_range",
    "long_range",
    "retrospective",
  ]),
  relation_family: z.array(RelationFamilySchema).min(1),
  relation_mode: z.enum([
    "direct_influence",
    "indirect_tradition",
    "shared_problem",
    "shared_representation",
    "structural_similarity",
    "retrospective_connection",
    "speculative",
  ]),
  certainty: CertaintySchema,
  phase: z.literal(1),
  status: GraphStatusSchema,
  language_status: LanguageStatusesSchema,
  source_refs: z.array(SourceRefSchema).min(1),
  tags: z.array(z.string()).default([]),
});

export type EdgeFrontmatter = z.infer<typeof EdgeSchema>;
