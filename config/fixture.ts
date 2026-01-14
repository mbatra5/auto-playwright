import { test as base, createBdd } from "playwright-bdd";
import { test as baseEyes } from "@applitools/eyes-playwright/fixture";
import { World } from "./world";
import { expect, mergeTests } from "@playwright/test";
import { Eyes } from "@applitools/eyes-playwright";
import dotenv from "dotenv";
import { getBaseUrl } from "../utils/env-util";

export const test = mergeTests(base, baseEyes).extend<{ world: World }>({
  world: async ({ page, eyes }, use, testInfo) => {
    const world = new World(page, eyes as Eyes, testInfo, expect);
      try {
      await use(world);
    } finally {
      // Always close the page if open
      if (page && !page.isClosed()) {
        await page.close();
      }
      // Always close the context if open
      const context = page.context();
      if (context) {
        await context.close();
      }
    }
  },
});

export const { Given, When, Then, Before, BeforeAll } = createBdd(test, {
  worldFixture: "world",
});

BeforeAll(async function () {
  dotenv.config({ path: "./config/env_config/env.env" });

  const baseUrl = getBaseUrl();
});
