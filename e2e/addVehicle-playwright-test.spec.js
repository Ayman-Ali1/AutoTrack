import exp from 'constants';

// @ts-check
const { test, expect } = require('@playwright/test');
const { time } = require('console');

// change this to the URL of your website, could be local or GitHub pages
const websiteURL = 'http://127.0.0.1:5500/add-vehicle.html';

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


test('Required input fields and button(s) on load', async ({ page }) => {

    // Click the input fields.
    await expect(page.locator('#owner')).toBeVisible();
    await expect(page.locator('#rego')).toBeVisible();
    await expect(page.locator('#make')).toBeVisible();
    await expect(page.locator('#model')).toBeVisible();
    await expect(page.locator('#colour')).toBeVisible();

    // Check that button is visible and disabled.
    await expect(page.locator('#check-owner-btn')).toBeVisible();
    await expect(page.locator('#check-owner-btn')).toBeDisabled();

});

test('Results container exists', async ({ page }) => {

    // Check that results container exists in code
    await expect(page.locator('#owner-results')).toHaveCount(1);

});

test('Results message container exists', async ({ page }) => {

    // Check that message containers exists in code

    await expect(page.locator('#message-owner')).toHaveCount(1);
    await expect(page.locator('#message-vehicle')).toHaveCount(1);

});

test('"Check owner" become available once filled and loads result', async ({ page }) => {


    await page.locator('#owner').fill('Tom');

    const checkOwnerBtn = page.locator('#check-owner-btn');

    await expect(checkOwnerBtn).toBeVisible();
    await expect(checkOwnerBtn).toBeEnabled();

    await expect(page.locator('#check-owner-btn')).toBeEnabled();

    await checkOwnerBtn.scrollIntoViewIfNeeded();
    await checkOwnerBtn.click();

    await expect(page.locator('#new-owner-btn')).toBeVisible();


});

test('Search shows match for exact match', async ({ page }) => {


    await page.locator('#owner').fill('Rachel Smith');

    const checkOwnerBtn = page.locator('#check-owner-btn');

    await checkOwnerBtn.scrollIntoViewIfNeeded();
    await checkOwnerBtn.click();

    await expect(page.locator('#owner-results')).toContainText('Rachel Smith');

});

test('Search shows match for partial match', async ({ page }) => {


    await page.locator('#owner').fill('Rac');

    const checkOwnerBtn = page.locator('#check-owner-btn');

    await checkOwnerBtn.scrollIntoViewIfNeeded();
    await checkOwnerBtn.click();

    await expect(page.locator('#owner-results')).toContainText('Rachel Smith');

});


test('Search shows match for case insensitive match', async ({ page }) => {

    await page.locator('#owner').fill('racHel sMith');

    const checkOwnerBtn = page.locator('#check-owner-btn');

    await checkOwnerBtn.scrollIntoViewIfNeeded();
    await checkOwnerBtn.click();

    await expect(page.locator('#owner-results')).toContainText('Rachel Smith');

});

test('Search shows match for multiple match to common name', async ({ page }) => {

    await page.locator('#owner').fill('Rachel');

    const checkOwnerBtn = page.locator('#check-owner-btn');

    await checkOwnerBtn.scrollIntoViewIfNeeded();
    await checkOwnerBtn.click();

    await expect(page.locator('#owner-results')).toContainText('Rachel Smith');
    await expect(page.locator('#owner-results')).toContainText('Rachel Johnson');

});

test('All required information is displayed', async ({ page }) => {

    await page.locator('#owner').fill('Rachel Smith');

    const checkOwnerBtn = page.locator('#check-owner-btn');

    await checkOwnerBtn.scrollIntoViewIfNeeded();
    await checkOwnerBtn.click();

    await expect(page.locator('#owner-results')).toContainText('PersonID');
    await expect(page.locator('#owner-results')).toContainText('1');

    await expect(page.locator('#owner-results')).toContainText('Name');
    await expect(page.locator('#owner-results')).toContainText('Rachel Smith');

    await expect(page.locator('#owner-results')).toContainText('Address');
    await expect(page.locator('#owner-results')).toContainText('Wollaton');

    await expect(page.locator('#owner-results')).toContainText('DOB');
    await expect(page.locator('#owner-results')).toContainText('1979-06-05');

    await expect(page.locator('#owner-results')).toContainText('LicenseNumber');
    await expect(page.locator('#owner-results')).toContainText('SG345PQ');

    await expect(page.locator('#owner-results')).toContainText('ExpiryDate');
    await expect(page.locator('#owner-results')).toContainText('2020-05-05');

});

test('Correct select count buttons (1 count)', async ({ page }) => {

    await page.locator('#owner').fill('Rachel Smith');

    const checkOwnerBtn = page.locator('#check-owner-btn');

    await checkOwnerBtn.scrollIntoViewIfNeeded();
    await checkOwnerBtn.click();

    await expect(page.getByRole('button', { name: 'Select owner' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Select owner' })).toHaveCount(1);

});

test('Correct select count buttons (5 count)', async ({ page }) => {

    await page.locator('#owner').fill('e');

    const checkOwnerBtn = page.locator('#check-owner-btn');

    await checkOwnerBtn.scrollIntoViewIfNeeded();
    await checkOwnerBtn.click();

    await expect(page.getByRole('button', { name: 'Select owner' })).toHaveCount(5);

});

test('New owner button appears after owner search (when owner exists in database)', async ({ page }) => {

    await page.locator('#owner').fill('Rachel');

    const checkOwnerBtn = page.locator('#check-owner-btn');

    await checkOwnerBtn.scrollIntoViewIfNeeded();
    await checkOwnerBtn.click();

    await expect(page.getByRole('button', { name: 'New owner' })).toHaveCount(1);

});

test('New owner button appears after owner search (when owner does not exists in database)', async ({ page }) => {

    await page.locator('#owner').fill('John Doe');

    const checkOwnerBtn = page.locator('#check-owner-btn');

    await checkOwnerBtn.scrollIntoViewIfNeeded();
    await checkOwnerBtn.click();

    await expect(page.getByRole('button', { name: 'New owner' })).toHaveCount(1);

});

test('Selecting an owner populates owner fields correctly', async ({ page }) => {

    await page.locator('#owner').fill('Rachel Smith');


    const checkOwnerBtn = page.locator('#check-owner-btn');
    await checkOwnerBtn.scrollIntoViewIfNeeded();
    await checkOwnerBtn.click();

    await page.getByRole('button', { name: 'Select owner' }).click();

    await expect(page.locator('#owner')).toHaveValue('Rachel Smith');
    await expect(page.locator('#address')).toHaveValue('Wollaton');
    await expect(page.locator('#dob')).toHaveValue('1979-06-05');
    await expect(page.locator('#license')).toHaveValue('SG345PQ');
    await expect(page.locator('#expire')).toHaveValue('2020-05-05');


});

test('Selected owner input fields are disabled', async ({ page }) => {

    await page.locator('#owner').fill('Rachel Smith');


    const checkOwnerBtn = page.locator('#check-owner-btn');
    await checkOwnerBtn.scrollIntoViewIfNeeded();
    await checkOwnerBtn.click();

    await page.getByRole('button', { name: 'Select owner' }).click();

    await expect(page.locator('#owner')).toBeDisabled();
    await expect(page.locator('#address')).toBeDisabled();
    await expect(page.locator('#dob')).toBeDisabled();
    await expect(page.locator('#license')).toBeDisabled();
    await expect(page.locator('#expire')).toBeDisabled();

});

test('Add vehicle button becomes available after selected owner', async ({ page }) => {

    await page.locator('#owner').fill('Rachel Smith');


    const checkOwnerBtn = page.locator('#check-owner-btn');
    await checkOwnerBtn.scrollIntoViewIfNeeded();
    await checkOwnerBtn.click();

    await page.getByRole('button', { name: 'Select owner' }).click();

    await expect(page.getByRole('button', { name: 'Add vehicle' })).toHaveCount(1);
    await expect(page.getByRole('button', { name: 'Add vehicle' })).toBeVisible();
});

test('Adds new vehicle to existing owner', async ({ page }) => {

    await page.locator('#owner').fill('Rachel Smith');


    const checkOwnerBtn = page.locator('#check-owner-btn');
    await checkOwnerBtn.scrollIntoViewIfNeeded();
    await checkOwnerBtn.click();

    await page.getByRole('button', { name: 'Select owner' }).click();

    await page.locator('#rego').fill('RA24SMH');
    await page.locator('#make').fill('Toyota');
    await page.locator('#model').fill('2000GT');
    await page.locator('#colour').fill('Red');

    await page.getByRole('button', { name: 'Add vehicle' }).click();

});

test('Success message after adding new vehicle to existing owner', async ({ page }) => {

    // Make sure to reset table before testing this

    await page.locator('#owner').fill('Rachel Smith');

    const checkOwnerBtn = page.locator('#check-owner-btn');
    await checkOwnerBtn.scrollIntoViewIfNeeded();
    await checkOwnerBtn.click();

    await page.getByRole('button', { name: 'Select owner' }).click();

    await page.locator('#rego').fill('RA22SMH');
    await page.locator('#make').fill('Toyota');
    await page.locator('#model').fill('Supra');
    await page.locator('#colour').fill('Red');

    await page.getByRole('button', { name: 'Add vehicle' }).click();
    
    await expect(page.locator('#message-vehicle')).toContainText('Vehicle added successfully');
    

});


test('"New owner" button opens new form correctly', async ({ page }) => {


    await page.locator('#owner').fill('John Doe');

    const checkOwnerBtn = page.locator('#check-owner-btn');
    await checkOwnerBtn.scrollIntoViewIfNeeded();
    await checkOwnerBtn.click();

    await page.getByRole('button', { name: 'New owner' }).click();
    
    await expect(page.locator('#name')).toBeVisible();
    await expect(page.locator('#address')).toBeVisible();
    await expect(page.locator('#dob')).toBeVisible();
    await expect(page.locator('#license')).toBeVisible();
    await expect(page.locator('#expire')).toBeVisible();

    

});


test('Vehicle fields hidden for new owner form', async ({ page }) => {


    await page.locator('#owner').fill('John Doe');

    const checkOwnerBtn = page.locator('#check-owner-btn');
    await checkOwnerBtn.scrollIntoViewIfNeeded();
    await checkOwnerBtn.click();

    await page.getByRole('button', { name: 'New owner' }).click();
    
    await expect(page.locator('#rego')).toBeHidden();
    await expect(page.locator('#make')).toBeHidden();
    await expect(page.locator('#model')).toBeHidden();
    await expect(page.locator('#colour')).toBeHidden();
    
    

});


test('Adding new owner', async ({ page }) => {


    await page.locator('#owner').fill('John Doe');
    

    const checkOwnerBtn = page.locator('#check-owner-btn');
    await checkOwnerBtn.scrollIntoViewIfNeeded();
    await checkOwnerBtn.click();

    await page.getByRole('button', { name: 'New owner' }).click();
    
    await expect(page.locator('#name')).toHaveValue('John Doe');
    await page.locator('#address').fill('Tokyo');
    await page.locator('#dob').fill('2002-04-18');
    await page.locator('#license').fill('DJ510EN');
    await page.locator('#expire').fill('2080-05-31');

    await page.getByRole('button', { name: 'Add owner' }).click();    

});

test('Success messge after adding new owner', async ({ page }) => {


    await page.locator('#owner').fill('Ethan Walker');
    

    const checkOwnerBtn = page.locator('#check-owner-btn');
    await checkOwnerBtn.scrollIntoViewIfNeeded();
    await checkOwnerBtn.click();

    await page.getByRole('button', { name: 'New owner' }).click();
    
    await expect(page.locator('#name')).toHaveValue('Ethan Walker');
    await page.locator('#address').fill('Manchester');
    await page.locator('#dob').fill('1997-08-15');
    await page.locator('#license').fill('KP482MV');
    await page.locator('#expire').fill('2031-04-27');

    await page.getByRole('button', { name: 'Add owner' }).click();
    
    
    await expect(page.locator('#message-owner')).toContainText('Owner added successfully');

});


test('Owner fields become disabled after adding the new owner', async ({ page }) => {


    await page.locator('#owner').fill('Olivia Bennett');
    

    const checkOwnerBtn = page.locator('#check-owner-btn');
    await checkOwnerBtn.scrollIntoViewIfNeeded();
    await checkOwnerBtn.click();

    await page.getByRole('button', { name: 'New owner' }).click();
    
    await expect(page.locator('#name')).toHaveValue('Olivia Bennett');
    await page.locator('#address').fill('Birmingham');
    await page.locator('#dob').fill('2000-01-29');
    await page.locator('#license').fill('ZX615RT');
    await page.locator('#expire').fill('2034-10-12');

    await page.getByRole('button', { name: 'Add owner' }).click();
    
    
    await expect(page.locator('#owner')).toBeDisabled();
    await expect(page.locator('#address')).toBeDisabled();
    await expect(page.locator('#dob')).toBeDisabled();
    await expect(page.locator('#license')).toBeDisabled();
    await expect(page.locator('#expire')).toBeDisabled();

});

test('Vehicle fields appear after adding new owner', async ({ page }) => {


    await page.locator('#owner').fill('Daniel Foster');
    

    const checkOwnerBtn = page.locator('#check-owner-btn');
    await checkOwnerBtn.scrollIntoViewIfNeeded();
    await checkOwnerBtn.click();

    await page.getByRole('button', { name: 'New owner' }).click();
    
    await expect(page.locator('#name')).toHaveValue('Daniel Foster');
    await page.locator('#address').fill('Edinburgh');
    await page.locator('#dob').fill('1994-05-03');
    await page.locator('#license').fill('HG903PL');
    await page.locator('#expire').fill('2029-06-18');

    await page.getByRole('button', { name: 'Add owner' }).click();
    
    
    await expect(page.locator('#rego')).toBeVisible();
    await expect(page.locator('#make')).toBeVisible();
    await expect(page.locator('#model')).toBeVisible();
    await expect(page.locator('#colour')).toBeVisible();
    

});

test('Successful vehicle insert after creating new owner', async ({ page }) => {


    await page.locator('#owner').fill('Edward Newgate');
    

    const checkOwnerBtn = page.locator('#check-owner-btn');
    await checkOwnerBtn.scrollIntoViewIfNeeded();
    await checkOwnerBtn.click();

    await page.getByRole('button', { name: 'New owner' }).click();
    
    await expect(page.locator('#name')).toHaveValue('Edward Newgate');
    await page.locator('#address').fill('Sphinx Island');
    await page.locator('#dob').fill('1972-04-06');
    await page.locator('#license').fill('MA433NF');
    await page.locator('#expire').fill('2033-04-13');

    await page.getByRole('button', { name: 'Add owner' }).click();
    
    
    await page.locator('#rego').fill('ED724GT');
    await page.locator('#make').fill('Range Rover');
    await page.locator('#model').fill('Autobiography');
    await page.locator('#colour').fill('Black');
    
    await page.getByRole('button', { name: 'Add vehicle' }).click();
});

test('Empty owner does not run query', async ({ page }) => {


    await expect(page.locator('#owner')).toHaveValue('');

    await expect(page.locator('#check-owner-btn')).toBeDisabled();

    await expect(page.locator('#owner-results')).toBeEmpty();
});

test('Add owner fails when owner fields are empty', async ({ page }) => {


    await page.locator('#owner').fill('Charlotte Linlin');

    await page.locator('#check-owner-btn').click();

    await page.getByRole('button', {name:'New owner'}).click();

    await page.getByRole('button', {name:'Add owner'}).click();

    await expect(page.locator('#message-owner')).toContainText('Error');
});

test('Duplicate owner insertion prevention', async ({ page }) => {


    await page.locator('#owner').fill('Rachel Smith');
    

    const checkOwnerBtn = page.locator('#check-owner-btn');
    await checkOwnerBtn.scrollIntoViewIfNeeded();
    await checkOwnerBtn.click();

    await page.getByRole('button', { name: 'New owner' }).click();
    
    await expect(page.locator('#name')).toHaveValue('Rachel Smith');
    await page.locator('#address').fill('Wollaton');
    await page.locator('#dob').fill('1979-06-05');
    await page.locator('#license').fill('SG345PQ');
    await page.locator('#expire').fill('2020-05-05');

    await page.getByRole('button', { name: 'Add owner' }).click();
    
    await expect(page.locator('#add-vehicle-btn')).toBeHidden();
});

test('Duplicate owner insertion message', async ({ page }) => {


    await page.locator('#owner').fill('Rachel Smith');
    

    const checkOwnerBtn = page.locator('#check-owner-btn');
    await checkOwnerBtn.scrollIntoViewIfNeeded();
    await checkOwnerBtn.click();

    await page.getByRole('button', { name: 'New owner' }).click();
    
    await expect(page.locator('#name')).toHaveValue('Rachel Smith');
    await page.locator('#address').fill('Wollaton');
    await page.locator('#dob').fill('1979-06-05');
    await page.locator('#license').fill('SG345PQ');
    await page.locator('#expire').fill('2020-05-05');

    await page.getByRole('button', { name: 'Add owner' }).click();
    
    await expect(page.locator('#message-owner' )).toContainText('Error');
});

test('Duplicate vehicle insertion', async ({ page }) => {


    await page.locator('#owner').fill('Rachel Smith');
    

    const checkOwnerBtn = page.locator('#check-owner-btn');
    await checkOwnerBtn.scrollIntoViewIfNeeded();
    await checkOwnerBtn.click();

    await page.getByRole('button', { name: 'Select owner' }).click();
    
    await expect(page.locator('#name')).toHaveValue('Rachel Smith');
    await page.locator('#rego').fill('NG51PKO');
    await page.locator('#make').fill('Ford');
    await page.locator('#model').fill('Fiesta');
    await page.locator('#colour').fill('Grey');

    await page.getByRole('button', { name: 'Add vehicle' }).click();
    
    await expect(page.locator('#message-vehicle')).toContainText('Error: Vehicle already exists');
});



test('Adding vehicle fails when registration is empty with correct error style on border', async ({ page }) => {


    await page.locator('#owner').fill('Rachel Smith');


    const checkOwnerBtn = page.locator('#check-owner-btn');
    await checkOwnerBtn.scrollIntoViewIfNeeded();
    await checkOwnerBtn.click();

    await page.getByRole('button', { name: 'Select owner' }).click();

    await page.locator('#make').fill('BMW');
    await page.locator('#model').fill('M240i');
    await page.locator('#colour').fill('Purple');

    await page.getByRole('button', { name: 'Add vehicle' }).click();

    
    await expect(page.locator('#message-vehicle' )).toContainText('Error');
    await expect(page.locator('#rego')).toHaveClass(/error-border-warning/);

});

test('Adding vehicle fails when make is empty with correct error style on border', async ({ page }) => {


    await page.locator('#owner').fill('Rachel Smith');


    const checkOwnerBtn = page.locator('#check-owner-btn');
    await checkOwnerBtn.scrollIntoViewIfNeeded();
    await checkOwnerBtn.click();

    await page.getByRole('button', { name: 'Select owner' }).click();

    await page.locator('#rego').fill('BX22SMH');
    await page.locator('#model').fill('M240i');
    await page.locator('#colour').fill('Purple');

    await page.getByRole('button', { name: 'Add vehicle' }).click();

    
    await expect(page.locator('#message-vehicle')).toContainText('Error');
    await expect(page.locator('#make')).toHaveClass(/error-border-warning/);

});

test('Adding vehicle fails when model is empty with correct error style on border', async ({ page }) => {


    await page.locator('#owner').fill('Rachel Smith');


    const checkOwnerBtn = page.locator('#check-owner-btn');
    await checkOwnerBtn.scrollIntoViewIfNeeded();
    await checkOwnerBtn.click();

    await page.getByRole('button', { name: 'Select owner' }).click();

    await page.locator('#rego').fill('BX22SMH');
    await page.locator('#make').fill('BMW');
    await page.locator('#colour').fill('Purple');

    await page.getByRole('button', { name: 'Add vehicle' }).click();

    
    await expect(page.locator('#message-vehicle')).toContainText('Error');
    await expect(page.locator('#model')).toHaveClass(/error-border-warning/);

});

test('Adding vehicle fails when colour is empty with correct error style on border', async ({ page }) => {


    await page.locator('#owner').fill('Rachel Smith');


    const checkOwnerBtn = page.locator('#check-owner-btn');
    await checkOwnerBtn.scrollIntoViewIfNeeded();
    await checkOwnerBtn.click();

    await page.getByRole('button', { name: 'Select owner' }).click();

    await page.locator('#rego').fill('BX22SMH');
    await page.locator('#make').fill('BMW');
    await page.locator('#model').fill('M240i');

    await page.getByRole('button', { name: 'Add vehicle' }).click();

    
    await expect(page.locator('#message-vehicle')).toContainText('Error');
    await expect(page.locator('#colour')).toHaveClass(/error-border-warning/);

});

test('Newly added owner appears in People search', async ({ page }) => {


    await page.locator('#owner').fill('Rocks D.Xebec');
    
    const checkOwnerBtn = page.locator('#check-owner-btn');

    await checkOwnerBtn.scrollIntoViewIfNeeded();
    await checkOwnerBtn.click();
    await page.getByRole('button', { name: 'New owner' }).click();
    
    
    await page.locator('#address').fill('God Valley');
    await page.locator('#dob').fill('1938-01-01');
    await page.locator('#license').fill('RX038DX');
    await page.locator('#expire').fill('2029-06-18');

    await page.getByRole('button', { name: 'Add owner' }).click();

    await expect(page.locator('#message-owner')).toContainText('Owner added successfully');

    await page.getByRole('link', { name: 'People search' }).click();
    
    await page.locator('#name').fill('Rocks D.Xebec');

    await page.getByRole('button', { name: 'Submit' }).click();

    await expect(page.locator('#message')).toContainText('Search successful');

    await expect(page.locator('#results')).toContainText('Rocks D.Xebec');
    await expect(page.locator('#results')).toContainText('1938-01-01');
    await expect(page.locator('#results')).toContainText('RX038DX');
    await expect(page.locator('#results')).toContainText('2029-06-18');
    await expect(page.locator('#results')).toContainText('God Valley');
});

test('Newly added vehicle appears in Vehicle search', async ({ page }) => {

    await page.locator('#owner').fill('Rachel Smith');
    

    const checkOwnerBtn = page.locator('#check-owner-btn');
    await checkOwnerBtn.scrollIntoViewIfNeeded();
    await checkOwnerBtn.click();

    await page.getByRole('button', { name: 'Select owner' }).click();
    
    await expect(page.locator('#name')).toHaveValue('Rachel Smith');
    await page.locator('#rego').fill('GD943KS');
    await page.locator('#make').fill('Lamborghini');
    await page.locator('#model').fill('Urus Performante');
    await page.locator('#colour').fill('Matte Grey');

    await page.getByRole('button', { name: 'Add vehicle' }).click();

    await expect(page.locator('#message-vehicle')).toContainText('Vehicle added successfully');

    await page.getByRole('link', { name: 'Vehicle search' }).click();
    
    await page.locator('#rego').fill('GD943KS');

    await page.getByRole('button', { name: 'Submit' }).click();

    await expect(page.locator('#results')).toContainText('GD943KS');
    await expect(page.locator('#results')).toContainText('Lamborghini');
    await expect(page.locator('#results')).toContainText('Urus Performante');
    await expect(page.locator('#results')).toContainText('Matte Grey');
});

test('Reset button restores database to original values', async ({ page }) => {
    //adding 3 people and 3 vehicles, then checking that they exist in people and vehicle page
    //there after clicking on the "Reset" button and checking that the added data has been reset

    await page.locator('#owner').fill('Silvers Rayleigh');
    

    const checkOwnerBtn = page.locator('#check-owner-btn');
    await checkOwnerBtn.scrollIntoViewIfNeeded();
    await checkOwnerBtn.click();

    await page.getByRole('button', { name: 'New owner' }).click();
    
    await expect(page.locator('#name')).toHaveValue('Silvers Rayleigh');
    await page.locator('#address').fill('Sabaody Archipelago');
    await page.locator('#dob').fill('1955-03-11');
    await page.locator('#license').fill('SR311GH');
    await page.locator('#expire').fill('2031-07-22');

    await page.getByRole('button', { name: 'Add owner' }).click();

    await expect(page.locator('#message-owner')).toContainText('Owner added successfully');

    await page.locator('#rego').fill('DK11NGS');
    await page.locator('#make').fill('Aston Martin');
    await page.locator('#model').fill('DB11');
    await page.locator('#colour').fill('Silver');

    await page.getByRole('button', { name: 'Add vehicle' }).click();

    await expect(page.locator('#message-vehicle')).toContainText('Vehicle added successfully');

    
    await page.getByRole('link', { name: 'Add a vehicle' }).click();
    

    // Reset all values to original
    await page.getByRole('button', { name: 'Reset' }).click();
    await page.waitForTimeout(1000);
    await page.waitForLoadState('domcontentloaded');
    

    // Begin search for values to make sure they dont exist anymore

    await page.getByRole('link', { name: 'People search' }).click();

    await page.locator('#name').fill('Silvers Rayleigh');
    await page.getByRole('button', { name: 'Submit' }).click();

    await expect(page.locator('#message')).toContainText('No result found');
    await expect(page.locator('#results')).not.toContainText('Silvers Rayleigh');
    await expect(page.locator('#results')).not.toContainText('Sabaody Archipelago');
    await expect(page.locator('#results')).not.toContainText('1955-03-11');
    await expect(page.locator('#results')).not.toContainText('SR311GH');
    await expect(page.locator('#results')).not.toContainText('2031-07-22');



});