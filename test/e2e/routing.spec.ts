import { expect, test } from "@playwright/test";

test.describe("Locale routing", () => {
	for (const locale of ["en", "it", "de", "fr"]) {
		test(`/${locale} renders with status 200`, async ({ page }) => {
			const response = await page.goto(`/${locale}`);
			expect(response?.status()).toBe(200);
			await expect(page.locator("html")).toHaveAttribute("lang", locale);
		});
	}

	for (const path of ["/xx", "/.env", "/en-US"]) {
		test(`${path} returns the 404 page`, async ({ page }) => {
			const response = await page.goto(path);
			expect(response?.status()).toBe(404);
			await expect(page.getByRole("heading", { level: 1, name: "Page not found" })).toBeVisible();
			await expect(page.locator("html")).toHaveAttribute("lang", "en");
		});
	}

	for (const path of ["/xx/opengraph-image", "/xx/twitter-image"]) {
		test(`${path} returns 404`, async ({ request }) => {
			const response = await request.get(path);
			expect(response.status()).toBe(404);
		});
	}

	test("/en/opengraph-image still renders", async ({ request }) => {
		const response = await request.get("/en/opengraph-image");
		expect(response.status()).toBe(200);
		expect(response.headers()["content-type"]).toContain("image/png");
	});

	test("404 page links back to the home page", async ({ page }) => {
		await page.goto("/xx");
		await page.getByRole("link", { name: "Back to home" }).click();
		await expect(page).toHaveURL(/\/en$/);
	});
});
