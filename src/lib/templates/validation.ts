import { z } from "zod";
import type { Field } from "./types";

const baseShape = { id: z.string().min(1), label: z.string().min(1) };

export const fieldSchema: z.ZodType<Field> = z.lazy(() =>
  z.discriminatedUnion("kind", [
    z.object({ kind: z.literal("text"), ...baseShape }),
    z.object({ kind: z.literal("number"), ...baseShape }),
    z.object({ kind: z.literal("date"), ...baseShape }),
    z.object({ kind: z.literal("time"), ...baseShape }),
    z.object({ kind: z.literal("select"), ...baseShape, options: z.array(z.string()).min(1) }),
    z.object({ kind: z.literal("attendance"), ...baseShape }),
    z.object({ kind: z.literal("list"), ...baseShape }),
    z.object({ kind: z.literal("group"), ...baseShape, fields: z.array(fieldSchema).min(1) }),
  ])
);

export const templateInputSchema = z.object({
  name: z.string().min(1, "Name is required"),
  slug: z
    .string()
    .min(1)
    .regex(/^[a-z0-9-]+$/, "Slug can only contain lowercase letters, numbers, and hyphens"),
  schema: z.array(fieldSchema).min(1, "At least one field is required"),
  templateText: z.string().min(1, "Template text is required"),
});

export type TemplateInput = z.infer<typeof templateInputSchema>;
