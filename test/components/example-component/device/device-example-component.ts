import { Given, When, Then } from "../../../../config/fixture";

/**
 * TEMPLATE: Device-Specific Step Definitions
 * 
 * This file contains step definitions that are specific to mobile device testing.
 * Most steps should be in the common-steps file.
 * 
 * Use this file for:
 * - Mobile-specific interactions (swipe, pinch, etc.)
 * - Device-specific assertions
 * - Steps that behave differently on device vs desktop
 */

// Example device-specific step
When("I swipe left on the component", async function () {
  // Mobile-specific swipe logic here
  const component = this.page.locator(".component");
  const box = await component.boundingBox();
  if (box) {
    await this.page.mouse.move(box.x + box.width - 10, box.y + box.height / 2);
    await this.page.mouse.down();
    await this.page.mouse.move(box.x + 10, box.y + box.height / 2);
    await this.page.mouse.up();
  }
});

// Most steps should be in example-component-common-steps.ts
// This file is optional and only needed for device-specific behavior

