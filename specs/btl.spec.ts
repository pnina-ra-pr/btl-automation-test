// @ts-check
import { test, expect } from '@playwright/test';
import { searchFieldHomePage,clickSubCategoryButtons, checkBreadcrumbs } from './pageActions';


test.beforeEach('navigate to btl', async({page})=>{
  await page.goto('https://www.btl.gov.il/Pages/default.aspx')

})

//The test checks rhe site navigates to "דוגמה לחישוב דמי ביטוח לעצמאי" page 
// after type by search field
// can choose value from suggestion dropDown in search 
test('check the page after navigate by search result', async ({ page }) => {
  await searchFieldHomePage(page , "חישוב דמי ביטוח לעובד עצמאי")
  await expect(page.locator('h1')).toContainText('דוגמה לחישוב דמי ביטוח לעובד עצמאי');

})


//click on "דמי ביטוח" after it click sub category "דמי ביטוח בריאות" 
//The test checks the site navigated to "דמי ביטוח בריאות" page
//The test checks the breadcrumbs
test('check the navigate and breadcrumbs after navigate by subCategory button',async ({ page }) => {
  const category= "דמי ביטוח"
  const subCategory=  "דמי ביטוח בריאות"
  const HomeLabel= "דף הבית"
  await clickSubCategoryButtons(page, category, subCategory)
  await expect(page.locator('h1', {hasText:subCategory})).toBeVisible()
  await checkBreadcrumbs(page, [HomeLabel,category, subCategory])

})
