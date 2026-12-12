import { z } from "zod";

export const FieldSchema = z.enum([
  "mathematics",
  "computer_information",
  "astronomy",
  "physics",
  "chemistry",
  "materials_science",
  "earth_environment",
  "biology",
  "medicine_health",
  "agriculture_food",
  "engineering_technology",
]);

export const StatusValueSchema = z.enum([
  "draft",
  "source_checked",
  "reviewed",
  "stable",
  "deprecated",
]);

export const CertaintySchema = z.enum([
  "high",
  "medium",
  "low",
  "disputed",
  "speculative",
]);

export const LanguageStatusSchema = z.enum([
  "stub",
  "draft",
  "reviewed",
  "stable",
]);

export const LanguageTextSchema = z.object({
  zh: z.string().trim().min(1),
  en: z.string().trim().min(1),
});

export const PersonRefSchema = LanguageTextSchema.extend({
  wikidata_id: z.string().regex(/^Q\d+$/).optional(),
});

export const SourceIdSchema = z.string().regex(/^source(\.[a-z0-9-]+)+$/);

const sourceReference = z.object({
  id: SourceIdSchema,
  locator: z.string().trim().min(1).optional(),
  url: z.string().url().optional(),
  language: z.enum(["zh", "en"]).optional(),
  page_id: z.number().int().positive().optional(),
  revision_id: z.number().int().positive().optional(),
  accessed: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
});

export const wikipediaSourceId = "source.wikipedia.science-history-timelines";
const wikipediaRevision = sourceReference
  .extend({ id: z.literal(wikipediaSourceId) })
  .required({ page_id: true, revision_id: true, url: true, accessed: true })
  .refine(
    (ref) => URL.canParse(ref.url) && new URL(ref.url).searchParams.get("oldid") === String(ref.revision_id),
    { message: "Wikipedia URL must link to the given revision_id" },
  );

export const SourceRefSchema = z.preprocess(
  (value) => typeof value === "string" ? { id: value } : value,
  sourceReference.refine(
    (ref) => ref.id !== wikipediaSourceId || !(ref.url || ref.page_id || ref.revision_id) ||
      wikipediaRevision.safeParse(ref).success,
    { message: "An explicit Wikipedia reference needs a page, revision, matching URL and access date" },
  ),
);

export const WikipediaProvenanceSchema = z.object({
  nodes: z.record(z.string(), wikipediaRevision),
  people: z.record(z.string(), z.object({ wikidata_id: z.string().regex(/^Q\d+$/) })),
});

export type WikipediaProvenance = z.infer<typeof WikipediaProvenanceSchema>;

export type PersonRef = z.infer<typeof PersonRefSchema>;
export type SourceRef = z.infer<typeof SourceRefSchema>;

export const PeriodSchema = z
  .object({
    label: z.string().min(1),
    start_year: z.number().int(),
    end_year: z.number().int(),
  })
  .refine((period) => period.start_year <= period.end_year, {
    message: "start_year must be <= end_year",
  });

export const GraphStatusSchema = z.object({
  content: StatusValueSchema,
  graph: z.enum(["visible", "hidden"]).default("visible"),
});

export const LanguageStatusesSchema = z.object({
  zh: LanguageStatusSchema,
  en: LanguageStatusSchema,
});

export const IdSchema = z.string().regex(/^[a-z]+(\.[a-z0-9-]+)+$/);
