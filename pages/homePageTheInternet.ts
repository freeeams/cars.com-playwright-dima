
import { expect, Locator, Page } from '@playwright/test'
export class Homepage {
    dropDown : Locator
    constructor(page: Page) {
        
        this.dropDown = page.getByRole('link', { name: 'Dropdown' })

    }
    async clickDropDown(): Promise<void> {
        await this.dropDown.click()
    }
}

