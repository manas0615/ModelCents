import { expect, test } from "@playwright/test";

test.describe("ModelCents application scaffold smoke tests", () => {
  test("renders the landing shell with product identity and no runtime errors", async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on("pageerror", (error) => {
      pageErrors.push(error.message);
    });

    const response = await page.goto("/");
    expect(response?.status()).toBe(200);

    await expect(page).toHaveTitle(/ModelCents/);
    await expect(
      page.getByRole("heading", { level: 1, name: "ModelCents" }),
    ).toBeVisible();
    await expect(page.getByText("Spend smarter on every token.")).toBeVisible();
    await expect(
      page.getByText(/free LLM workload cost-intelligence application/i),
    ).toBeVisible();

    expect(pageErrors).toEqual([]);
  });

  test("serves generic health check from GET /api/health", async ({
    request,
  }) => {
    const response = await request.get("/api/health");
    expect(response.status()).toBe(200);
    expect(response.headers()["cache-control"]).toBe("no-store");

    const body: unknown = await response.json();
    expect(body).toEqual({
      status: "ok",
      service: "modelcents",
    });
  });
});
