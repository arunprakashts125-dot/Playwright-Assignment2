import { Page, expect } from "@playwright/test";
import path from "path";
import { Productpage } from "./productPage";

const ENV = {
  notfoundurl: 'about:blank'
};

export class ProductEditPage extends Productpage {
  readonly page: Page;

  // Locators
  readonly pagenotfound;
  //Constructor
  constructor(page: Page) {
    super(page);
    this.page = page;
 this.pagenotfound =this.page.getByRole('heading', { name: 'Page Not Found' })
  }

  //action menthods 
  async openProductEditPage(productname: string) {

   //click on products button
    await this.Products.waitFor({state : 'visible'});
    await this.Products.click();
    //enter product name in search box
   await this.Productssearch.waitFor({state:'visible'});
  
   
   await this.Productssearch.fill(productname);
   //press enterkay to search 
    await this.page.keyboard.press('Enter');
    await this.page.waitForLoadState;

    if (await this.pagenotfound.isVisible()) {
  try {
    console.log("⚠️ Page not found detected, attempting to go back...");
    await this.page.goBack();
    await this.page.waitForLoadState('domcontentloaded');
    console.log("✅ Navigated back successfully");
  } catch (error) {
    console.error("❌ Failed to go back:", error);
 
    await this.page.goto(ENV.notfoundurl);
  }
}

   //click on search result
    const productRow = this.page.locator(`text=${productname}`);
    await productRow.waitFor({state:'visible'});
    await productRow.click();
  }

  async updateProductName(productnamebeforeupdate :string,newName: string,) {
    await this.generalinfoname.fill('');
    await this.generalinfoname.fill(newName);
    await this.Save.click();
     await this.validatetoastermessage();
    // Confirm updated name in field
    const updatedValue = await this.generalinfoname.inputValue();
    expect(updatedValue).toBe(newName);

    console.log(`✅ Product name  "${productnamebeforeupdate}"updated to "${newName}" successfully.`);
    return updatedValue;
  }

  
  async uploadnewProductImage(imageRelativePath: string) {
    await this.uploaddocument(imageRelativePath)
    await this.Save.click();

    await this.validatetoastermessage();

    const uploadedFileName = path.basename(path.resolve(imageRelativePath));

    const uploadedImage = this.page.locator(`#images div.img img[src*="${uploadedFileName}"]`);
    await expect(uploadedImage).toBeVisible({ timeout: 7000 });

    const newSrc = await uploadedImage.getAttribute('src');
    expect(newSrc).toContain(uploadedFileName);

    console.log(`✅ Image "${uploadedFileName}" uploaded successfully: ${newSrc}`);
  }


}