import { describe, expect, it } from "vitest";
import { GET } from "@/app/api/health/route";
import { createHealthPayload, healthResponseSchema } from "@/lib/health";

describe("health contract", () => {
  it("builds a generic schema-valid health payload", () => {
    const payload = createHealthPayload();
    const parsed = healthResponseSchema.safeParse(payload);

    expect(parsed.success).toBe(true);
    expect(payload).toEqual({
      status: "ok",
      service: "modelcents",
    });
  });
});

describe("GET /api/health", () => {
  it("returns 200 with no-store caching and no sensitive details", async () => {
    const response = GET();
    const body: unknown = await response.json();

    expect(response.status).toBe(200);
    expect(response.headers.get("cache-control")).toBe("no-store");

    const parsed = healthResponseSchema.parse(body);
    expect(parsed).toEqual({
      status: "ok",
      service: "modelcents",
    });

    expect(Object.keys(body as Record<string, unknown>).sort()).toEqual([
      "service",
      "status",
    ]);
  });
});
