import { test, expect, BrowserContext, Page } from '@playwright/test';
import { LoginPage } from '../Pages/Loginpage';
import { DashboardPage } from '../pages/dashboardPage';
import { Productpage } from '../pages/productPage';
import { ProductEditPage } from '../pages/productEditPage';
import admin from '../utils/testData';
import { getDBConnection } from '../utils/dbConnection';
import dotenv from "dotenv";
dotenv.config();

const ENV = {

  sysfileinput: process.env.SYS_FILE_INPUT || 'tests/assets/default-file.png',
  sysupdatedocument: process.env.SYS_UPDATED_DOCUMENT || 'tests/assets/default-update.png',
};
function getUniqueProductData() {
  const unique = Date.now().toString();
  return {
    generalinfo: {
      name: `Test Product ${unique}`,
      SKU: `SKU-${unique}`,
      sku: `SKU-${unique}`,
      price: '9.99',
      weight: '1',
      Quantity: '10',
      updatedname: `Test Product Updated ${unique}`
    },
    SEO: {
      urlkey: `test-product-${unique}`,
      metatitle: 'Test Meta Title',
      metakeyword: 'test,product',
      metadescription: 'Test product description'
    }
  };
}

//  Load unique product test data
const productData = getUniqueProductData();
const general = productData.generalinfo;
const seo = productData.SEO;

test.describe.serial('Product CRUD Flow POM', () => { 
  let context: BrowserContext;
  let page: Page;

  test.describe.configure({ retries: 2 }); 

  test.beforeAll(async ({ browser }) => {
    
    context = await browser.newContext();
    page = await context.newPage();

    const login = new LoginPage(page);
    await login.gotobaseurl();
    await login.login(admin.email, admin.password);

    await page.waitForLoadState('networkidle'); 
    console.log('✅ Logged in once before all tests');
  });

  // 🧩 TC01 - Create Product
  test('TC01 - Create Product', async () => {
    const dashboard = new DashboardPage(page);
    const productpage = new Productpage(page); 

    await dashboard.navigatecreatenewproduct();
    await productpage.Createnewproduct( 
      general.name, general.SKU, general.price,
      general.weight, general.Quantity,
      seo.urlkey, seo.metatitle, seo.metakeyword, seo.metadescription
    );

    await productpage.uploaddocument(ENV.sysfileinput); 
    await productpage.clickonsave();
    await productpage.validatetoastermessage(); 
    await productpage.backfromproductedit();
    await productpage.searchfortheproduct(general.name, general.SKU, parseFloat(general.price)); 

   
  });

  // 🧩 TC02 - Update Product Name
  test('TC02 - Update Product name', async () => {
    const editpage = new ProductEditPage(page);
    await editpage.openProductEditPage(general.name);
    await editpage.updateProductName(general.name, general.updatedname);

  
  });

  // 🧩 TC03 - Upload More Image
  test('TC03 - upload more Image', async () => {
    const editpage = new ProductEditPage(page);
    await editpage.openProductEditPage(general.updatedname);
    await editpage.uploadnewProductImage(ENV.sysupdatedocument); // ✅ Upload new image

   
  });

  // 🧩 TC04 - Verify Product Exists in DB
  test("Verify created/updated product exists in DB", async () => {
    const client = await getDBConnection(); //  client connection

    // 🧩 Expected product details 
  const expectedProductName = general.updatedname; // name after update
  const expectedSku = general.sku;                       
                     

 const result = await client.query(`
  SELECT 
  p.product_id,
  p.sku,
  p.price,
  p.created_at,
  pd.name
FROM public.product p
JOIN public.product_description pd
  ON p.product_id = pd.product_description_product_id
ORDER BY p.created_at DESC
LIMIT 1;

`);

  const count = await client.query(`
    SELECT COUNT(*)
    FROM public.product_description;
  `);

  

  // Log row count
  console.log("Product count:", count.rows[0].count);

  // // Extract product names into array
  // const productNames = result.rows.map(row => row.name);
  // console.log("Product names:", productNames);

   //Method 1: for...of loop
  const productNames1 = [];
  for (const row of result.rows) {
    productNames1.push(row.name);

     if(productNames1 == expectedProductName ){

    console.log(`updated productname stored in db   :"${productNames1}"`)

  }
  else {
    console.log("not matched")
  }
}
  await client.end();
});


  test.afterAll(async () => {
    await context.close(); // ✅ Cleanup context after all tests
  });
});