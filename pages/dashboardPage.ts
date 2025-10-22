
import { Page, expect, Locator } from '@playwright/test'; 


export class DashboardPage {
     readonly page: Page;
    //Locators
     readonly Products;
     readonly Newproduct;
    
//Constructor
    constructor(page: Page) {
        this.page = page;
    
        //Initialize Locators
        this.Products = this.page.getByRole('link', { name: 'Products', exact: true })
        this.Newproduct = this.page.getByRole('link', { name: 'New Product' }).nth(1)
    }

  async navigatetoproductspage(): Promise<void> {
    await this.Products.waitFor({state : 'visible'});
    await this.Products.click();
    
  }

async navigatecreatenewproduct(): Promise<void> {
    await this.Products.click();
    await this.Newproduct.click();
  }

  async verifyDashboardVisible(): Promise<void> {


}
}
