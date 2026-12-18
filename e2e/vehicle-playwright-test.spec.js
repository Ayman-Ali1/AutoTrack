import exp from 'constants';

// @ts-check
const { test, expect } = require('@playwright/test');
const { time } = require('console');

// change this to the URL of your website, could be local or GitHub pages
const websiteURL = 'http://127.0.0.1:5500/vehicle-search.html';

// Go to the website home page before each test.
test.beforeEach(async ({ page }) => {
    await page.goto(websiteURL);
    
    await page.getByRole('button', { name: 'Reset' }).click();
    await page.waitForTimeout(1000);
    await page.waitForLoadState('domcontentloaded');
});

// page links
test('People search - nav link', async ({ page }) => {

    // Click the 'People search' link.
    await page.getByRole('link', { name: 'People search' }).click();

    // Expect a heading 'People Search"
    await expect(page.getByRole('heading', { name: 'People Search' })).toBeVisible();

});

test('Vehicle search - nav link', async ({ page }) => {

    // Click the 'vehicle search' link.
    await page.getByRole('link', { name: 'Vehicle search' }).click();

    // Expects page to have a heading 'Vehicle search'.
    await expect(page.getByRole('heading', { name: 'Vehicle Search' })).toBeVisible();
});

test('Add vehicle - nav link', async ({ page }) => {

    // Click the 'Add a vehicle' link.
    await page.getByRole('link', { name: 'Add a vehicle' }).click();

    // Expects page to have a heading 'Add a vehicle'.
    await expect(page.getByRole('heading', { name: 'Add a Vehicle' })).toBeVisible();

});

test('Search by exact registration', async ({ page }) => {

    await page.locator('#rego').fill("SFD43FH");
    await page.locator('#submit').click();

    await page.waitForTimeout(1000)

    await expect(page.locator("#results")).toContainText("Oliver Reps");
    await expect(page.locator("#results")).toContainText("JR123DE");
    await expect(page.locator("#results")).toContainText("SFD43FH");
    await expect(page.locator("#results")).toContainText("Lancia");
    await expect(page.locator("#results")).toContainText("Thema");
    await expect(page.locator("#results")).toContainText("Blue");

});

test('Search by partial registration', async ({ page }) => {

    await page.locator('#rego').fill("SFD43");
    await page.locator('#submit').click();

    await page.waitForTimeout(1000)

    await expect(page.locator("#results")).toContainText("Oliver Reps");
    await expect(page.locator("#results")).toContainText("JR123DE");
    await expect(page.locator("#results")).toContainText("SFD43FH");
    await expect(page.locator("#results")).toContainText("Lancia");
    await expect(page.locator("#results")).toContainText("Thema");
    await expect(page.locator("#results")).toContainText("Blue");

});
test('Search by case insensitve registration', async ({ page }) => {

    await page.locator('#rego').fill("sfd43");
    await page.locator('#submit').click();

    await page.waitForTimeout(1000)

    await expect(page.locator("#results")).toContainText("Oliver Reps");
    await expect(page.locator("#results")).toContainText("JR123DE");
    await expect(page.locator("#results")).toContainText("SFD43FH");
    await expect(page.locator("#results")).toContainText("Lancia");
    await expect(page.locator("#results")).toContainText("Thema");
    await expect(page.locator("#results")).toContainText("Blue");

});



test('Message after successful search', async ({ page }) => {

    await page.locator('#rego').fill("SFD43FH");
    await page.locator('#submit').click();

    await expect(page.locator("#message")).toContainText("Search successful");

});

test('Empty search', async ({ page }) => {

    await page.locator('#rego').fill("");
    await page.locator('#submit').click();

    await expect(page.locator("#message")).toContainText("Error: Empty Field");
    await expect(page.locator('#rego')).toHaveClass(/error-border-warning/);

});

test('No results search', async ({ page }) => {

    await page.locator('#rego').fill("LSA821D");
    await page.locator('#submit').click();

    await expect(page.locator("#message")).toContainText("No result found");

});
test('Search with Unknown owner', async ({ page }) => {

    await page.locator('#rego').fill("KWK24JI");
    await page.locator('#submit').click();

    await expect(page.locator("#results")).toContainText("Unknown");
    await expect(page.locator("#results")).toContainText("Unknown Owner");


});
/*
test('Search by case insensitive name', async ({ page }) => {

    await page.locator('#name').fill("racHE");
    await page.locator('#submit').click();

    await expect(page.locator("#results")).toContainText("1");
    await expect(page.locator("#results")).toContainText("Rachel Smith");
    await expect(page.locator("#results")).toContainText("Wollaton");
    await expect(page.locator("#results")).toContainText("1979-06-05");
    await expect(page.locator("#results")).toContainText("SG345PQ");
    await expect(page.locator("#results")).toContainText("2020-05-05");

});

test('Search by exact License number', async ({ page }) => {

    await page.locator('#license').fill("SG345PQ");
    await page.locator('#submit').click();

    await expect(page.locator("#results")).toContainText("1");
    await expect(page.locator("#results")).toContainText("Rachel Smith");
    await expect(page.locator("#results")).toContainText("Wollaton");
    await expect(page.locator("#results")).toContainText("1979-06-05");
    await expect(page.locator("#results")).toContainText("SG345PQ");
    await expect(page.locator("#results")).toContainText("2020-05-05");


});

test('Search by partial License number', async ({ page }) => {

    await page.locator('#license').fill("SG34");
    await page.locator('#submit').click();

    await expect(page.locator("#results")).toContainText("1");
    await expect(page.locator("#results")).toContainText("Rachel Smith");
    await expect(page.locator("#results")).toContainText("Wollaton");
    await expect(page.locator("#results")).toContainText("1979-06-05");
    await expect(page.locator("#results")).toContainText("SG345PQ");
    await expect(page.locator("#results")).toContainText("2020-05-05");


});

test('Search by case insensitive License number', async ({ page }) => {

    await page.locator('#license').fill("sg345");
    await page.locator('#submit').click();

    await expect(page.locator("#results")).toContainText("1");
    await expect(page.locator("#results")).toContainText("Rachel Smith");
    await expect(page.locator("#results")).toContainText("Wollaton");
    await expect(page.locator("#results")).toContainText("1979-06-05");
    await expect(page.locator("#results")).toContainText("SG345PQ");
    await expect(page.locator("#results")).toContainText("2020-05-05");

});

test('Search by name - mutiple matches', async ({ page }) => {

    await page.locator('#name').fill("Rache");
    await page.locator('#submit').click();

    await expect(page.locator("#results")).toContainText("1");
    await expect(page.locator("#results")).toContainText("Rachel Smith");
    await expect(page.locator("#results")).toContainText("Wollaton");
    await expect(page.locator("#results")).toContainText("1979-06-05");
    await expect(page.locator("#results")).toContainText("SG345PQ");
    await expect(page.locator("#results")).toContainText("2020-05-05");

    await expect(page.locator("#results")).toContainText("5");
    await expect(page.locator("#results")).toContainText("Rachel Johnson");
    await expect(page.locator("#results")).toContainText("London");
    await expect(page.locator("#results")).toContainText("2000-01-01");
    await expect(page.locator("#results")).toContainText("JK239GB");
    await expect(page.locator("#results")).toContainText("2023-08-12");

});

test('Search by license number - mutiple matches', async ({ page }) => {

    await page.locator('#license').fill("3");
    await page.locator('#submit').click();

    await expect(page.locator("#results")).toContainText("3");
    await expect(page.locator("#results")).toContainText("Oliver Reps");
    await expect(page.locator("#results")).toContainText("London");
    await expect(page.locator("#results")).toContainText("2000-01-01");
    await expect(page.locator("#results")).toContainText("JK239GB");
    await expect(page.locator("#results")).toContainText("2023-08-12");

    await expect(page.locator("#results")).toContainText("5");
    await expect(page.locator("#results")).toContainText("Rachel Johnson");
    await expect(page.locator("#results")).toContainText("London");
    await expect(page.locator("#results")).toContainText("2000-01-01");
    await expect(page.locator("#results")).toContainText("JK239GB");
    await expect(page.locator("#results")).toContainText("2023-08-12");

});

test('Empty fields', async ({ page }) => {

    await page.locator('#license').fill("");
    await page.locator('#submit').click();

    
    await expect(page.locator("#results")).toContainText("");
    await expect(page.locator("#message")).toContainText("Error: Please enter a name or license number");
    await expect(page.locator('#name')).toHaveClass(/error-border-warning/);
    await expect(page.locator('#license')).toHaveClass(/error-border-warning/);
    

});

test('Both fields are filled', async ({ page }) => {

    await page.locator('#name').fill("Rachel");
    await page.locator('#license').fill("SG34PQ");
    
    await page.locator('#submit').click();

    
    await expect(page.locator("#results")).toContainText("");
    await expect(page.locator("#message")).toContainText("Error: Both input fields cannot be used");
    await expect(page.locator('#name')).toHaveClass(/error-border-warning/);
    await expect(page.locator('#license')).toHaveClass(/error-border-warning/);
    

});

test('No result - name', async ({ page }) => {

    await page.locator('#name').fill("Shanks");
    await page.locator('#submit').click();

    
    await expect(page.locator("#results")).toContainText("No result found!");
    await expect(page.locator("#message")).toContainText("No result found");


});

test('No result - license', async ({ page }) => {

    await page.locator('#license').fill("1EP887");
    await page.locator('#submit').click();

    
    await expect(page.locator("#results")).toContainText("No result found!");
    await expect(page.locator("#message")).toContainText("No result found");


});*/