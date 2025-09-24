import { test, expect } from '@playwright/test';
import { Homepage } from '../pages/homePageTheInternet';
import { Dropdown } from '../pages/dropDownPage';
test('Go to dropdown', async ({ page }) => {

    
    await page.goto('https://the-internet.herokuapp.com/')
    let newHomePage = new Homepage(page)
    await newHomePage.clickDropDown()
    let newDropDownPage = new Dropdown(page)
    await newDropDownPage.validateDropDown('Option 1')
    await newDropDownPage.verifyOptionSelected('Option 1')
})

test('Go to dropdown 2', async ({ page }) => {

  await page.goto('https://the-internet.herokuapp.com/')
  let newHomePage = new Homepage(page)
  await newHomePage.clickDropDown()
  let newDropDownPage =new Dropdown(page)
  await newDropDownPage.validateDropDown('Option 2')
  await newDropDownPage.verifyOptionSelected('2')
})