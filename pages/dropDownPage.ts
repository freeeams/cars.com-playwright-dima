
import { Page, Locator, expect } from '@playwright/test'

export class Dropdown {
    selectDropDownOption: Locator;
    constructor(page: Page) {
        this.selectDropDownOption = page.locator('<a href="/dropdown">]')
    }
    async validateDropDown(option: string): Promise<void> {
        await this.selectDropDownOption.selectOption(option)

    }
    async verifyOptionSelected(option: string): Promise<void> {
        await expect(this.selectDropDownOption).toHaveValue(option)
    }
}