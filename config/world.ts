import { Eyes } from "@applitools/eyes-playwright";
import { Page, TestInfo, Expect } from "@playwright/test";

export class World {
  constructor(
    public page: Page,
    public eyes: Eyes,
    public testInfo: TestInfo,
    public expect: Expect,
  ) {}
}

