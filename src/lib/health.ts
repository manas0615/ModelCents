import { z } from "zod";

export const healthResponseSchema = z.object({
  status: z.literal("ok"),
  service: z.literal("modelcents"),
});

export type HealthResponse = z.infer<typeof healthResponseSchema>;

export function createHealthPayload(): HealthResponse {
  return healthResponseSchema.parse({
    status: "ok",
    service: "modelcents",
  });
}
