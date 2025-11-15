import { test, expect } from "@playwright/test";

test("iFrame test", async ({ page }) => {
  await page.goto("https://practice.cydeo.com/iframe");
  let myFrame = page.frameLocator("iframe#mce_0_ifr");

  let elementInsideTheFrame = myFrame.locator("//body[@id='tinymce']");

  //  await page.waitForTimeout(2000);

  const body = myFrame.locator("body#tinymce");

  // Wait for iframe and body to be ready
  await body.waitFor({ state: "visible" });

  // await elementInsideTheFrame.clear();
  // await elementInsideTheFrame.press("Control+A", "delete");
  // Clear existing text
  await body.evaluate((el) => (el.innerHTML = ""));
  // Add new text
  await body.evaluate((el) => (el.innerText = "Hello World!"));

  await page.waitForTimeout(2000);
  // await elementInsideTheFrame.fill("Hello World!");

  // await page.waitForTimeout(2000);

  await expect(elementInsideTheFrame).toHaveText("Hello World!");
});
