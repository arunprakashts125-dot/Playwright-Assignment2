import { test, expect, Page } from "@playwright/test";
import path from "path";
import { DashboardPage } from "./dashboardPage";

export class Productpage extends DashboardPage {
  readonly page: Page;
  //Locators

  readonly generalinfoname;
  readonly generalinfoSKU;
  readonly generalinfoprice;
  readonly generalinfoweight;
  readonly productstatusdisabled;
  readonly productstatusenabled;
  readonly selectattributescolor;
  readonly selectattributessize;
  readonly SEOurlkey;
  readonly SEOmetetitle;
  readonly SEOmetakeywords;
  readonly SEOmetadescription;
  readonly Save;
  readonly Quantitymanditory;
  readonly Productssearch;
  readonly back_editproduct;


  constructor(page: Page) {
    super(page);
    this.page = page;

  
    this.generalinfoname = this.page.getByRole("textbox", { name: "Name" });
    this.generalinfoSKU = this.page.getByRole("textbox", { name: "SKU" });
    this.generalinfoprice = this.page.getByRole("textbox", { name: "Price" });
    this.generalinfoweight = this.page.getByRole("textbox", { name: "Weight" });
    this.productstatusdisabled = this.page.getByLabel("Disabled");
    this.productstatusenabled = this.page.getByLabel("Enabled");
    this.selectattributescolor = this.page.locator(
      "select[id='attributes[0][value]']"
    );
    this.selectattributessize = this.page.locator(
      "select[id='attributes[1][value]']"
    );
    this.SEOurlkey = this.page.locator("#urlKey");
    this.SEOmetetitle = this.page.locator("#metaTitle");
    this.SEOmetakeywords = this.page.locator("#metaKeywords");
    this.SEOmetadescription = this.page.locator("#meta_description");
    this.Save = this.page.getByRole("button", { name: "Save" });
    this.Quantitymanditory = this.page.getByRole("textbox", {
      name: "Quantity",
    });
    this.Productssearch = this.page
      .getByRole("heading", { name: "Status Product type" })
      .getByPlaceholder("Search");
    this.back_editproduct = this.page
      .getByRole("link")
      .filter({ hasText: /^$/ })
      .first();
  }

 
  async Createnewproduct(
    name: string,
    SKU: string,
    genaralprice: number,
    Generalweight: number,
    GeneralQuantity: number,
    url: string,
    metatitle: string,
    metakeyword: string,
    metadescription: string
  ) {
    await this.generalinfoname.fill(name);
    await this.generalinfoSKU.fill(SKU);
    await this.generalinfoprice.fill(genaralprice.toString());
    await this.generalinfoweight.fill(Generalweight.toString());
    await this.Quantitymanditory.fill(GeneralQuantity.toString());

    if (!(await this.page.getByLabel("Enabled").isChecked())) {
      await this.productstatusdisabled.check({ force: true });
    }
    if (await this.page.getByLabel("Disabled").isChecked()) {
      await this.productstatusenabled.uncheck({ force: true });
      //    };
    }

    //color
    await this.selectattributescolor.selectOption("1");
    await this.selectattributescolor.selectOption({ label: "Black" });
    await this.selectattributescolor.selectOption({ index: 3 });
    //Size
    await this.selectattributessize.selectOption("4");
    await this.selectattributessize.selectOption({ label: "XL" });
    await this.selectattributessize.selectOption({ index: 2 });
    //Search engine
    await this.SEOurlkey.fill(url);
    await this.SEOmetetitle.fill(metatitle);
    await this.SEOmetakeywords.fill(metakeyword);
    await this.SEOmetadescription.fill(metadescription);
  }

 //function to upload document 
  async uploaddocument(fileinputsys: string) {
    const fileinput = this.locate('#images input[type="file"]');
    const filepath = path.resolve(fileinputsys);

    await fileinput.setInputFiles(filepath);
  }

  locate(arg0: string) {
    return this.page.locator(arg0);
  }
//function to click on save button
  async clickonsave() {
    await this.Save.click();
    await this.page.waitForLoadState;
  }

  async searchfortheproduct(
    productname: string,
    productSKU: string,
    productPrice: number
  ) {
    await this.Products.click();
    await this.Productssearch.fill(productname);
    await this.page.keyboard.press("Enter");

    await this.page.waitForLoadState("networkidle");

    const productRow = this.page.locator(`text=${productname}`);
    await productRow.waitFor({ state: "visible" });
    await expect(productRow).toBeVisible();

    
    const skuCell = this.page.locator(
      `tr:has-text("${productname}") >> td:has-text("${productSKU}")`
    );
    const priceCell = this.page.locator(
      `tr:has-text("${productname}") >> td:has-text("${productPrice.toLocaleString(
        "en-US",
        { style: "currency", currency: "USD" }
      )}")`
    );

    await expect(skuCell).toBeVisible();
    await expect(priceCell).toBeVisible();

    console.log(
      `✅ Product "${productname}" successfully created in product grid.`
    );
  }


  async validatetoastermessage() {

    
    const toaster = this.page.locator("div.Toastify__toast-body");

   
    await expect(toaster).toBeVisible({ timeout: 5000 });

    
    await expect(toaster).toHaveText("Product saved successfully!");

    console.log("✅ Toaster message validated successfully!");
  }

  async backfromproductedit() {
    await this.back_editproduct.click();
  }
}

function locate(arg0: any, string: any) {
  throw new Error("Function not implemented.");
}