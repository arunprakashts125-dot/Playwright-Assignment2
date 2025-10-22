
import { Page, expect, Locator } from '@playwright/test'; 

 
export const ENV = {
  adminURL: process.env.ADMIN_URL ?? 'http://localhost:3000',
} as const;

export class LoginPage {
     readonly page: Page;
    //Locators
     readonly Login;
     readonly emailinput;
     readonly passwordinput;
     readonly signin;
    
   
    
    //Constructor
    constructor(page: Page) {
        this.page = page;
    
        //Initialize Locators
        this.Login = this.page.locator("//div[@class='self-center']//a//*[name()='svg']");
        this.emailinput = this.page.getByRole('textbox', { name: 'Email' });
        this.passwordinput = this.page.getByRole('textbox', { name: 'Password' });
        this.signin = this.page.getByRole('button', { name: 'SIGN IN' })
       
      
    }

  
  
  async gotobaseurl(): Promise<void> {
    await this.page.goto(ENV.adminURL, { waitUntil: 'networkidle' });
  }
  

  
  async login(emailin: string, password: string): Promise<void> {
    
   

    await this.emailinput.waitFor({ state: 'visible' }); 
    await this.emailinput.fill(emailin);
    await this.passwordinput.fill(password);
    await this.signin.click();
  }

  }





     



    

    


    

    