const {test, expect, request} = require ('@playwright/test');


test("valid login", async ({page}) =>
{
    page.goto("https://dev.indigoemr.com/");
   const locator =  await  page.locator(".auth__banner--title");
    await expect(locator).toContainText("Log in to Indigo");
    await page.locator("#email").fill("oluwapelumi@qacetech.ng");
    await page.locator("#password").fill("Oluwapelumi1");
    await page.locator("(//i[@class='fas fa-eye'])[1]").isVisible();
    await page.locator("(//div[@class='form-box '])[1]").click();
    await page.locator("button[type='button']").click();
    await expect(page).toHaveURL("https://dev.indigoemr.com/select-branch");
    await page.locator("(//div[@class='modal-select__input-container css-19bb58m'])[1]").click();
    await page.getByRole('option',{name:"Luth harvard university, cambridge, ma, usa"}).click();
    await page.locator("button[type='button']").click();
    await page.locator("(//div[@class='tw-col-span-12 md:tw-col-span-3'])[1]").click();
    await expect(page).toHaveURL("https://dev.indigoemr.com/frontdesk/dashboard");
}) 

test("invalid email", async ({page}) =>
{
      page.goto("https://dev.indigoemr.com/");
    const locator =  await  page.locator(".auth__banner--title");
    await expect(locator).toContainText("Log in to Indigo");
    await page.locator("#email").fill("oolaoluwa142@gmail.com");
    await page.locator("#password").fill("Oluwapelumi1");
    await page.locator("(//i[@class='fas fa-eye'])[1]").isVisible();
    await page.locator("(//div[@class='form-box '])[1]").click();
    await page.locator("button[type='button']").click();
    const errorMessage = await page.locator("(//span[@class='color-red'])[1]");
    await expect(errorMessage).toHaveText("Invalid login");
})

test("Invalid password", async ({page}) =>
{
      page.goto("https://dev.indigoemr.com/");
    const locator =  await  page.locator(".auth__banner--title");
    await expect(locator).toContainText("Log in to Indigo");
    await page.locator("#email").fill("oluwapelumi@qacetech.ng");
    await page.locator("#password").fill("Oluwapelum");
    await page.locator("(//i[@class='fas fa-eye'])[1]").isVisible();
    await page.locator("(//div[@class='form-box '])[1]").click();
    await page.locator("button[type='button']").click();
    const errorMessage = await page.locator("(//span[@class='color-red'])[1]");
    await expect(errorMessage).toHaveText("Invalid login. You have 2 tries left");
})



test("Both invalid", async ({page}) =>
{
      page.goto("https://dev.indigoemr.com/");
    const locator =  await  page.locator(".auth__banner--title");
    await expect(locator).toContainText("Log in to Indigo");
    await page.locator("#email").fill("oluwapelumi@yopmail.com");
    await page.locator("#password").fill("tola");
    await page.locator("(//i[@class='fas fa-eye'])[1]").isVisible();
    await page.locator("(//div[@class='form-box '])[1]").click();
    await page.locator("button[type='button']").click();
    const errorMessage = await page.locator("(//span[@class='color-red'])[1]");
    await expect(errorMessage).toHaveText("Invalid login");
})



test("Empty fields", async ({page}) =>
{
      page.goto("https://dev.indigoemr.com/");
    const locator =  await  page.locator(".auth__banner--title");
    await expect(locator).toContainText("Log in to Indigo");
    await page.locator("#email").fill("");
    await page.locator("#password").fill("");
    await page.locator("(//i[@class='fas fa-eye'])[1]").isVisible();
    await page.locator("(//div[@class='form-box '])[1]").click();
    await page.locator("button[type='button']").click();
    const errorMessage = await page.locator("(//span[@class='color-red'])[1]");
    await expect(errorMessage).toHaveText("Empty email address");
})