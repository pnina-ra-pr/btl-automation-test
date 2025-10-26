import { expect, Page } from '@playwright/test';

//function for type value in the search field and choose result 
export async function searchFieldHomePage(page: Page, query: string) {
const searchField= page.locator("id=TopQuestions")
await searchField.fill(query);
const chooseResult= page.locator('li',{hasText: query})
await searchField.press('Backspace')
await chooseResult.click()
}

//function for click on category and after it click on subCategory 
export async function clickSubCategoryButtons(page: Page, categoryName: string, subCategory: string) {
    const insurancePaymentButton= page.locator('a',{hasText:categoryName}).first()
    await insurancePaymentButton.click({ force: true }) 
    const healthInsuranceButton=  page.locator('a', {hasText:subCategory}).first()
    await healthInsuranceButton.click({ force: true })
}
//function for check the beardcrumbs
export async function checkBreadcrumbs(page:Page, breadcrumbsText: string[]) {
        const breadcrumbs = page.locator('li.breadcrumbs-item')
         
        for (let i = 0; i < breadcrumbsText.length; i++) {
            await expect(breadcrumbs.nth(i)).toContainText(breadcrumbsText[i]);
        }
}





