import { expect, type Locator, type Page } from '@playwright/test';
let message1 : string = "Hello";
console.log(message1);

function add(a:number,b:number):number{

return a + b;

}

add(3, 4);

let user: {name:string, age:number, location:string} = {name:"John", age:30, location:"Delhi"};

user.location = "Vadodara";

class CartPage
{
page:Page;    
cartProducts:Locator;
constructor(page:any)
{
    this.page = page;
    this.cartProducts = page.locator("div li").first();
    this.productsText = page.locator(".card-body b");
    this.cart =  page.locator("[routerlink*='cart']");
    this.orders = page.locator("button[routerlink*='myorders']");
    this.checkout = page.locator("text=Checkout");

}
